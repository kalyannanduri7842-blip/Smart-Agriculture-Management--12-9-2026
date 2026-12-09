import { NextFunction, Request, Response } from 'express';
import { getDbMode } from '../config/database';
import { getCacheMode } from '../config/redis';
import { UserRole } from '../constants/enums';
import { getEmailProviderStatus } from '../integrations/notificationService';
import { razorpayGateway } from '../integrations/razorpayService';
import {
  AgriculturalOrder,
  Attendance,
  AuditLog,
  Crop,
  CropHealthRecord,
  Delivery,
  DiseaseAnalysis,
  Equipment,
  EquipmentBooking,
  Farm,
  FarmExpense,
  FarmIncome,
  Farmer,
  GovernmentScheme,
  HarvestRecord,
  Inventory,
  InventoryProduct,
  InventoryTransaction,
  IrrigationRecord,
  LandPlot,
  MarketplaceListing,
  MarketPrice,
  MLRecommendation,
  Notification,
  Organization,
  Payment,
  PurchaseOrder,
  Review,
  SensorDevice,
  SensorReading,
  SoilTest,
  Supplier,
  SupportTicket,
  User,
  WeatherRecord,
  Worker,
  WorkTask,
} from '../models';
import * as farmService from '../services/authFarmCropService';
import * as iotInvService from '../services/iotInventoryRentService';
import * as marketService from '../services/marketplaceFinanceService';

export function health(_req: Request, res: Response) {
  res.json({
    success: true,
    service: 'AGRICORE Smart Agriculture API',
    databaseMode: getDbMode(),
    cacheMode: getCacheMode(),
    paymentProvider: razorpayGateway.providerName,
    isPaymentSimulated: razorpayGateway.isSimulated,
    emailProvider: getEmailProviderStatus(),
  });
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await farmService.login(req.body.email, req.body.password) }); } catch (e) { next(e); }
}
export async function refresh(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await farmService.refresh(req.body.refreshToken) }); } catch (e) { next(e); }
}
export async function registerFarmer(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await farmService.registerFarmer(req.body) }); } catch (e) { next(e); }
}

export async function getPublicCatalog(_req: Request, res: Response, next: NextFunction) {
  try {
    const [schemes, marketPrices, listings] = await Promise.all([
      GovernmentScheme.find().lean(),
      MarketPrice.find().lean(),
      MarketplaceListing.find({ isActive: true }).populate('farmerId', 'fullName district').lean(),
    ]);
    res.json({ success: true, data: { schemes, marketPrices, listings } });
  } catch (e) { next(e); }
}

export async function getMyFarmsAndCrops(req: Request, res: Response, next: NextFunction) {
  try {
    const farmFilter: Record<string, unknown> = { isDeleted: false };
    if (req.user!.role === UserRole.FARMER && req.user!.farmerId) farmFilter.farmerId = req.user!.farmerId;
    else if (req.user!.role === UserRole.ORG_ADMIN && req.user!.organizationId) farmFilter.organizationId = req.user!.organizationId;

    const farms = await Farm.find(farmFilter).lean();
    const farmIds = farms.map((f) => f._id);
    const [plots, crops, soilTests, weather, harvests, mlRecs, diseaseLogs, healthRecords] = await Promise.all([
      LandPlot.find({ farmId: { $in: farmIds } }).lean(),
      Crop.find({ farmId: { $in: farmIds } }).sort({ createdAt: -1 }).lean(),
      SoilTest.find({ farmId: { $in: farmIds } }).sort({ testedAt: -1 }).lean(),
      WeatherRecord.find({ farmId: { $in: farmIds } }).sort({ observedAt: -1 }).lean(),
      HarvestRecord.find(req.user!.role === UserRole.FARMER ? { farmerId: req.user!.farmerId } : {}).sort({ createdAt: -1 }).lean(),
      MLRecommendation.find(req.user!.role === UserRole.FARMER ? { farmerId: req.user!.farmerId } : {}).sort({ createdAt: -1 }).limit(10).lean(),
      DiseaseAnalysis.find(req.user!.role === UserRole.FARMER ? { farmerId: req.user!.farmerId } : {}).sort({ createdAt: -1 }).limit(10).lean(),
      CropHealthRecord.find().populate('cropId', 'cropName variety').sort({ createdAt: -1 }).limit(15).lean(),
    ]);
    res.json({ success: true, data: { farms, plots, crops, soilTests, weather, harvests, mlRecs, diseaseLogs, healthRecords } });
  } catch (e) { next(e); }
}

export async function getFarmById(req: Request, res: Response, next: NextFunction) {
  try {
    const farm = await farmService.assertFarmOwnership(req.user!, String(req.params.id));
    res.json({ success: true, data: farm });
  } catch (e) { next(e); }
}

export async function createFarm(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await farmService.createFarmWithPlot(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function createCrop(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await farmService.createCropPlan(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function addHarvest(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await farmService.recordHarvest(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function recommendCrop(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await farmService.saveSoilAndGetAiRecommendation(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function analyzeDisease(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await farmService.analyzeCropLeafDisease(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function postAgronomistAdvisory(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await farmService.addAgronomistReview(req.user!, req.body) }); } catch (e) { next(e); }
}

// IoT & Irrigation
export async function iotOverview(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = req.user!.role === UserRole.FARMER && req.user!.farmerId ? { farmerId: req.user!.farmerId } : {};
    const [devices, readings, irrigations] = await Promise.all([
      SensorDevice.find(filter).lean(),
      SensorReading.find(filter).sort({ createdAt: -1 }).limit(20).lean(),
      IrrigationRecord.find(filter).sort({ createdAt: -1 }).limit(15).lean(),
    ]);
    res.json({ success: true, data: { devices, readings, irrigations } });
  } catch (e) { next(e); }
}
export async function ingestTelemetry(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await iotInvService.ingestSensorReading(req.body) }); } catch (e) { next(e); }
}
export async function logIrrigation(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await iotInvService.logIrrigationSession(req.user!, req.body) }); } catch (e) { next(e); }
}

// Inventory, Equipment & Workers
export async function inventoryOverview(_req: Request, res: Response, next: NextFunction) {
  try {
    const [products, inventory, transactions, purchaseOrders, suppliers] = await Promise.all([
      InventoryProduct.find().lean(),
      Inventory.find().populate('productId').lean(),
      InventoryTransaction.find().populate('productId', 'name sku').sort({ createdAt: -1 }).limit(20).lean(),
      PurchaseOrder.find().populate('productId', 'name').populate('supplierId', 'name').sort({ createdAt: -1 }).lean(),
      Supplier.find().lean(),
    ]);
    res.json({ success: true, data: { products, inventory, transactions, purchaseOrders, suppliers } });
  } catch (e) { next(e); }
}
export async function createInvPO(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await iotInvService.createInventoryPO(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function receiveInvPO(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await iotInvService.receiveInventoryPO(req.user!, String(req.params.id)) }); } catch (e) { next(e); }
}
export async function issueInvProduct(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await iotInvService.issueInventoryProduct(req.user!, req.body) }); } catch (e) { next(e); }
}

export async function equipmentOverview(req: Request, res: Response, next: NextFunction) {
  try {
    const bFilter = req.user!.role === UserRole.FARMER && req.user!.farmerId ? { farmerId: req.user!.farmerId } : {};
    const [equipment, bookings] = await Promise.all([
      Equipment.find().lean(),
      EquipmentBooking.find(bFilter).populate('equipmentId', 'name equipmentCode dailyRate').populate('farmerId', 'fullName').sort({ createdAt: -1 }).lean(),
    ]);
    res.json({ success: true, data: { equipment, bookings } });
  } catch (e) { next(e); }
}
export async function bookEquipment(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await iotInvService.bookEquipmentRental(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function updateBookingStatus(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await iotInvService.approveOrCompleteEquipmentBooking(String(req.params.id), req.body.status) }); } catch (e) { next(e); }
}

export async function workforceOverview(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = req.user!.role === UserRole.FARMER && req.user!.farmerId ? { farmerId: req.user!.farmerId } : {};
    const [workers, attendance, tasks, deliveries] = await Promise.all([
      Worker.find(filter).lean(),
      Attendance.find(filter).populate('workerId', 'fullName skillType').sort({ createdAt: -1 }).limit(20).lean(),
      WorkTask.find(filter).sort({ createdAt: -1 }).limit(20).lean(),
      Delivery.find().populate('orderId', 'orderNumber totalAmount status').sort({ createdAt: -1 }).limit(20).lean(),
    ]);
    res.json({ success: true, data: { workers, attendance, tasks, deliveries } });
  } catch (e) { next(e); }
}
export async function markWorkerAttendance(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await iotInvService.recordWorkerAttendanceAndTask(req.user!, req.body) }); } catch (e) { next(e); }
}

// Marketplace & Finance
export async function marketplaceOverview(req: Request, res: Response, next: NextFunction) {
  try {
    const orderFilter: Record<string, unknown> = {};
    if (req.user!.role === UserRole.BUYER && req.user!.buyerId) orderFilter.buyerId = req.user!.buyerId;
    else if (req.user!.role === UserRole.FARMER && req.user!.farmerId) orderFilter.farmerId = req.user!.farmerId;

    const [listings, orders, payments, marketPrices] = await Promise.all([
      MarketplaceListing.find({ isActive: true }).populate('farmerId', 'fullName district').sort({ createdAt: -1 }).lean(),
      AgriculturalOrder.find(orderFilter).populate('listingId', 'cropName variety pricePerQtl').sort({ createdAt: -1 }).lean(),
      Payment.find(req.user!.role === UserRole.BUYER ? { payerId: req.user!.id } : {}).sort({ createdAt: -1 }).lean(),
      MarketPrice.find().lean(),
    ]);
    res.json({ success: true, data: { listings, orders, payments, marketPrices } });
  } catch (e) { next(e); }
}
export async function createMarketplaceListing(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await marketService.createListing(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function createOrder(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await marketService.placeMarketplaceOrder(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function verifyOrderPayment(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await marketService.verifyMarketplacePayment(req.user!, req.body) }); } catch (e) { next(e); }
}
export async function confirmDelivery(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await marketService.confirmDelivery(String(req.params.id)) }); } catch (e) { next(e); }
}

export async function financeAndSchemes(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = req.user!.role === UserRole.FARMER && req.user!.farmerId ? { farmerId: req.user!.farmerId } : {};
    const [incomes, expenses, schemes] = await Promise.all([
      FarmIncome.find(filter).sort({ createdAt: -1 }).lean(),
      FarmExpense.find(filter).sort({ createdAt: -1 }).lean(),
      GovernmentScheme.find().lean(),
    ]);
    res.json({ success: true, data: { incomes, expenses, schemes } });
  } catch (e) { next(e); }
}
export async function recordExpense(req: Request, res: Response, next: NextFunction) {
  try {
    const exp = await FarmExpense.create({ farmerId: req.user!.farmerId, ...req.body });
    res.status(201).json({ success: true, data: exp });
  } catch (e) { next(e); }
}

export async function analytics(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await marketService.getAgriAnalytics(req.user!) }); } catch (e) { next(e); }
}

export async function governance(_req: Request, res: Response, next: NextFunction) {
  try {
    const [orgs, farmers, users, auditLogs] = await Promise.all([
      Organization.find().lean(),
      Farmer.find().lean(),
      User.find().select('-passwordHash -refreshTokens').lean(),
      AuditLog.find().sort({ createdAt: -1 }).limit(30).lean(),
    ]);
    res.json({ success: true, data: { orgs, farmers, users, auditLogs } });
  } catch (e) { next(e); }
}

export async function notifications(req: Request, res: Response, next: NextFunction) {
  try {
    if (req.method === 'POST') {
      await Notification.updateMany({ userId: req.user!.id, isRead: false }, { isRead: true });
      res.json({ success: true });
      return;
    }
    res.json({ success: true, data: await Notification.find({ userId: req.user!.id }).sort({ createdAt: -1 }).limit(25).lean() });
  } catch (e) { next(e); }
}

export async function supportAndReview(req: Request, res: Response, next: NextFunction) {
  try {
    if (req.path.includes('reviews')) {
      const r = await Review.create({ buyerId: req.user!.buyerId, ...req.body });
      res.status(201).json({ success: true, data: r });
      return;
    }
    if (req.method === 'POST') {
      const t = await SupportTicket.create({ ticketNumber: `AG-TKT-${Date.now().toString().slice(-6)}`, userId: req.user!.id, ...req.body });
      res.status(201).json({ success: true, data: t });
      return;
    }
    res.json({ success: true, data: await SupportTicket.find({ userId: req.user!.id }).sort({ createdAt: -1 }).lean() });
  } catch (e) { next(e); }
}
