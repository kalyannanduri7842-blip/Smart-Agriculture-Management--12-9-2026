import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AccountStatus, CropStage, UserRole } from '../constants/enums';
import { requestCropRecommendation, requestDiseaseScreen } from '../integrations/aiWeatherClient';
import { notifyUser, recordAudit } from '../integrations/notificationService';
import { AuthContext } from '../middlewares/authMiddleware';
import {
  Crop,
  CropActivity,
  CropHealthRecord,
  CropPlan,
  DiseaseAnalysis,
  Farm,
  Farmer,
  HarvestRecord,
  IUser,
  LandPlot,
  MLRecommendation,
  SoilTest,
  User,
} from '../models';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError, UnauthorizedError } from '../utils/errors';

function signTokens(user: IUser) {
  const accessToken = jwt.sign(
    {
      sub: String(user._id),
      email: user.email,
      role: user.role,
      organizationId: user.organizationId ? String(user.organizationId) : undefined,
      farmerId: user.farmerId ? String(user.farmerId) : undefined,
      buyerId: user.buyerId ? String(user.buyerId) : undefined,
    },
    env.jwtAccessSecret,
    { expiresIn: env.jwtAccessExpiresIn as jwt.SignOptions['expiresIn'] }
  );
  const refreshToken = jwt.sign(
    { sub: String(user._id), jti: crypto.randomUUID() },
    env.jwtRefreshSecret,
    { expiresIn: env.jwtRefreshExpiresIn as jwt.SignOptions['expiresIn'] }
  );
  return { accessToken, refreshToken };
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new UnauthorizedError('Invalid email or password');
  }
  if (user.status !== AccountStatus.ACTIVE) throw new ForbiddenError('Account suspended');

  const tokens = signTokens(user);
  user.refreshTokens = [...user.refreshTokens.slice(-4), tokens.refreshToken];
  await user.save();

  await recordAudit({
    organizationId: user.organizationId ? String(user.organizationId) : undefined,
    actorId: String(user._id),
    actorRole: user.role,
    action: 'USER_LOGIN',
    entityType: 'User',
    entityId: String(user._id),
  });

  return {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      organizationId: user.organizationId,
      farmerId: user.farmerId,
      buyerId: user.buyerId,
    },
  };
}

export async function refresh(refreshToken: string) {
  try {
    const decoded = jwt.verify(refreshToken, env.jwtRefreshSecret) as { sub: string };
    const user = await User.findById(decoded.sub);
    if (!user || !user.refreshTokens.includes(refreshToken)) throw new UnauthorizedError('Invalid refresh token');
    const next = signTokens(user);
    user.refreshTokens = [...user.refreshTokens.filter((t) => t !== refreshToken).slice(-4), next.refreshToken];
    await user.save();
    return {
      accessToken: next.accessToken,
      refreshToken: next.refreshToken,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, organizationId: user.organizationId, farmerId: user.farmerId, buyerId: user.buyerId },
    };
  } catch {
    throw new UnauthorizedError('Expired refresh token');
  }
}

export async function registerFarmer(input: { fullName: string; email: string; password: string; district?: string; state?: string; phone?: string }) {
  const emailLower = input.email.toLowerCase().trim();
  if (await User.findOne({ email: emailLower })) throw new ConflictError('Email already registered');

  const farmer = await Farmer.create({
    fullName: input.fullName,
    district: input.district || 'Nizamabad',
    state: input.state || 'Telangana',
    phone: input.phone,
  });

  const user = await User.create({
    farmerId: farmer._id,
    fullName: input.fullName,
    email: emailLower,
    phone: input.phone,
    passwordHash: await bcrypt.hash(input.password, 10),
    role: UserRole.FARMER,
    status: AccountStatus.ACTIVE,
  });
  farmer.userId = user._id;
  await farmer.save();

  const tokens = signTokens(user);
  user.refreshTokens = [tokens.refreshToken];
  await user.save();

  return {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, farmerId: user.farmerId },
  };
}

export async function createFarmWithPlot(
  actor: AuthContext,
  input: { name: string; district: string; village?: string; areaAcres: number; soilType?: string; irrigationType?: string }
) {
  if (!actor.farmerId) throw new ForbiddenError('Only farmer accounts own farm registrations');
  const areaHectares = Math.round(input.areaAcres * 0.404686 * 100) / 100;

  const farm = await Farm.create({
    organizationId: actor.organizationId || undefined,
    farmerId: actor.farmerId,
    name: input.name,
    district: input.district,
    village: input.village || 'Rampur',
    areaAcres: input.areaAcres,
    areaHectares,
    soilType: input.soilType || 'Black Cotton Clay Loam',
    irrigationType: input.irrigationType || 'Drip Irrigation',
  });

  const plot = await LandPlot.create({
    farmerId: actor.farmerId,
    farmId: farm._id,
    plotCode: 'PLOT-A1',
    areaAcres: Math.round(input.areaAcres * 0.5 * 100) / 100,
    soilType: farm.soilType,
  });

  await Farmer.findByIdAndUpdate(actor.farmerId, { $inc: { totalAcres: input.areaAcres } });
  return { farm, plot };
}

export async function assertFarmOwnership(actor: AuthContext, farmId: string) {
  const farm = await Farm.findById(farmId);
  if (!farm || farm.isDeleted) throw new NotFoundError('Farm not found');
  if (actor.role === UserRole.FARMER && String(farm.farmerId) !== actor.farmerId) {
    throw new ForbiddenError('Farmer privacy isolation: cannot access another farmer farm records');
  }
  if (actor.role === UserRole.ORG_ADMIN && String(farm.organizationId) !== actor.organizationId) {
    throw new ForbiddenError('Organization isolation: farm belongs to another organization');
  }
  return farm;
}

export async function createCropPlan(
  actor: AuthContext,
  input: { farmId: string; cropName: string; variety: string; cultivationAcres?: number; expectedYieldQtl?: number; season?: string }
) {
  const farm = await assertFarmOwnership(actor, input.farmId);
  const crop = await Crop.create({
    organizationId: farm.organizationId,
    farmerId: farm.farmerId,
    farmId: farm._id,
    cropName: input.cropName,
    variety: input.variety,
    sowingDate: new Date(),
    expectedHarvestDate: new Date(Date.now() + 110 * 86400000),
    cultivationAcres: input.cultivationAcres || 2,
    expectedYieldQtl: input.expectedYieldQtl || 45,
    stage: CropStage.SOWING,
  });

  await CropPlan.create({ farmerId: farm.farmerId, cropId: crop._id, season: input.season || 'Rabi 2026', seedQtyKg: 25 });
  await CropActivity.create({ farmerId: farm.farmerId, cropId: crop._id, activityType: 'Basal Fertilization & Sowing', scheduledDate: new Date().toISOString().slice(0, 10) });
  return crop;
}

export async function recordHarvest(
  actor: AuthContext,
  input: { cropId: string; actualYieldQtl: number; qualityGrade?: string; moisturePct?: number; storageLocation?: string }
) {
  const crop = await Crop.findById(input.cropId);
  if (!crop) throw new NotFoundError('Crop not found');
  if (actor.role === UserRole.FARMER && String(crop.farmerId) !== actor.farmerId) throw new ForbiddenError('Forbidden harvest access');

  crop.stage = CropStage.HARVESTING;
  await crop.save();

  return HarvestRecord.create({
    farmerId: crop.farmerId,
    cropId: crop._id,
    harvestDate: new Date().toISOString().slice(0, 10),
    actualYieldQtl: input.actualYieldQtl,
    qualityGrade: input.qualityGrade || 'Grade-A',
    moisturePct: input.moisturePct || 12.2,
    storageLocation: input.storageLocation || 'On-Farm Solar Warehouse',
  });
}

export async function saveSoilAndGetAiRecommendation(
  actor: AuthContext,
  input: { farmId: string; ph: number; nitrogen: number; phosphorus: number; potassium: number; rainfall: number; temperature: number; humidity: number }
) {
  const farm = await assertFarmOwnership(actor, input.farmId);
  const soil = await SoilTest.create({
    farmerId: farm.farmerId,
    farmId: farm._id,
    ph: input.ph,
    nitrogen: input.nitrogen,
    phosphorus: input.phosphorus,
    potassium: input.potassium,
  });

  const aiRes = await requestCropRecommendation({ ...input, soilType: farm.soilType });
  const rec = await MLRecommendation.create({
    farmerId: farm.farmerId,
    farmId: farm._id,
    inputs: input,
    candidates: aiRes.candidates,
    confidence: aiRes.confidence,
    modelVersion: aiRes.modelVersion,
    disclaimer: aiRes.disclaimer,
  });

  return { soilTest: soil, recommendation: rec };
}

export async function analyzeCropLeafDisease(
  actor: AuthContext,
  input: { cropId?: string; cropType: string; imageFilename: string; imageBase64?: string }
) {
  if (!/\.(jpg|jpeg|png|webp)$/i.test(input.imageFilename)) {
    throw new BadRequestError('Unsupported image format. Upload JPG, PNG, or WEBP leaf images only.');
  }
  if (!actor.farmerId) throw new ForbiddenError('Farmer context required');

  const analysis = await requestDiseaseScreen(input);
  return DiseaseAnalysis.create({
    farmerId: actor.farmerId,
    cropId: input.cropId || undefined,
    cropType: input.cropType,
    imageFilename: input.imageFilename,
    predictedClass: analysis.predictedClass,
    confidence: analysis.confidence,
    precautionaryNotes: analysis.precautionaryNotes,
    expertReferralRecommended: true,
  });
}

export async function addAgronomistReview(actor: AuthContext, input: { cropId: string; healthStatus: string; advisoryNotes: string }) {
  const crop = await Crop.findById(input.cropId);
  if (!crop) throw new NotFoundError('Crop not found');
  const rec = await CropHealthRecord.create({
    farmerId: crop.farmerId,
    cropId: crop._id,
    officerId: actor.id,
    healthStatus: input.healthStatus,
    advisoryNotes: input.advisoryNotes,
  });
  const farmer = await Farmer.findById(crop.farmerId);
  if (farmer?.userId) {
    await notifyUser({
      userId: String(farmer.userId),
      farmerRoomId: String(farmer._id),
      title: 'Agronomist Field Review Posted',
      message: `${crop.cropName}: ${input.advisoryNotes}`,
      eventType: 'AGRONOMIST_ADVISORY',
    });
  }
  return rec;
}
