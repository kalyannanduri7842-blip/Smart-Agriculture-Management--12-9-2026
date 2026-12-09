import bcrypt from 'bcryptjs';
import { AccountStatus, CropCategory, CropStage, SensorType, UserRole } from '../constants/enums';
import {
  AgriculturalOfficer,
  Attendance,
  AuditLog,
  Buyer,
  Crop,
  CropActivity,
  CropHealthRecord,
  CropPlan,
  Equipment,
  Farm,
  Farmer,
  FarmExpense,
  FarmIncome,
  GovernmentScheme,
  Inventory,
  InventoryProduct,
  InventoryTransaction,
  IrrigationRecord,
  LandPlot,
  MarketplaceListing,
  MarketPrice,
  Notification,
  Organization,
  Permission,
  PurchaseOrder,
  Role,
  SensorDevice,
  SensorReading,
  SoilTest,
  Supplier,
  SystemSetting,
  User,
  WeatherRecord,
  Worker,
  WorkTask,
} from '../models';

export async function seedAgricoreData() {
  if ((await Organization.countDocuments()) > 0) return;

  for (const r of Object.values(UserRole)) {
    await Role.create({ name: r, description: `${r} dashboard role` });
    await Permission.create({ roleName: r, module: 'AGRICORE', actions: ['READ', 'EXECUTE'] });
  }

  const org = await Organization.create({
    name: 'GreenValley Cooperative FPO',
    code: 'GVFPO',
    district: 'Nizamabad',
    state: 'Telangana',
    email: 'ops@greenvalleyfpo.demo',
  });

  const hash = (pw: string) => bcrypt.hashSync(pw, 10);

  const [f1Profile, f2Profile] = await Farmer.create([
    { organizationId: org._id, fullName: 'Ramesh Rao', village: 'Bodhan', mandal: 'Bodhan', district: 'Nizamabad', state: 'Telangana', phone: '9848012345', totalAcres: 12 },
    { organizationId: org._id, fullName: 'Sita Devi', village: 'Armoor', district: 'Nizamabad', state: 'Telangana', phone: '9848055566', totalAcres: 8 },
  ]);

  const superAdmin = await User.create({ fullName: 'Arvind Patel', email: 'superadmin@agricore.com', passwordHash: hash('SuperAdmin@123'), role: UserRole.SUPER_ADMIN, status: AccountStatus.ACTIVE });
  const orgAdmin = await User.create({ organizationId: org._id, fullName: 'Lakshmi Narayana', email: 'orgadmin@agricore.com', passwordHash: hash('OrgAdmin@123'), role: UserRole.ORG_ADMIN, status: AccountStatus.ACTIVE });
  const farmer1User = await User.create({ organizationId: org._id, farmerId: f1Profile._id, fullName: 'Ramesh Rao', email: 'farmer@agricore.com', passwordHash: hash('Farmer@123'), role: UserRole.FARMER, status: AccountStatus.ACTIVE });
  const farmer2User = await User.create({ organizationId: org._id, farmerId: f2Profile._id, fullName: 'Sita Devi', email: 'farmer2@agricore.com', passwordHash: hash('Farmer@123'), role: UserRole.FARMER, status: AccountStatus.ACTIVE });
  const agroUser = await User.create({ organizationId: org._id, fullName: 'Dr. Kavita Iyer', email: 'agronomist@agricore.com', passwordHash: hash('Agronomist@123'), role: UserRole.AGRONOMIST, status: AccountStatus.ACTIVE });
  const invUser = await User.create({ organizationId: org._id, fullName: 'Harish Varma', email: 'inventory@agricore.com', passwordHash: hash('Inventory@123'), role: UserRole.INVENTORY_MANAGER, status: AccountStatus.ACTIVE });
  const eqUser = await User.create({ organizationId: org._id, fullName: 'Prakash Goud', email: 'equipment@agricore.com', passwordHash: hash('Equipment@123'), role: UserRole.EQUIPMENT_MANAGER, status: AccountStatus.ACTIVE });
  const buyerUser = await User.create({ fullName: 'Deccan Agro Traders', email: 'buyer@agricore.com', passwordHash: hash('Buyer@123'), role: UserRole.BUYER, status: AccountStatus.ACTIVE });
  const workerUser = await User.create({ organizationId: org._id, farmerId: f1Profile._id, fullName: 'Balaiah Shetty', email: 'worker@agricore.com', passwordHash: hash('Worker@123'), role: UserRole.FIELD_WORKER, status: AccountStatus.ACTIVE });

  f1Profile.userId = farmer1User._id;
  f2Profile.userId = farmer2User._id;
  await Promise.all([f1Profile.save(), f2Profile.save()]);

  await AgriculturalOfficer.create({ organizationId: org._id, userId: agroUser._id, assignedDistrict: 'Nizamabad' });
  const buyerProfile = await Buyer.create({ userId: buyerUser._id, businessName: 'Deccan Agro Traders Pvt Ltd', city: 'Hyderabad', gstin: '36AABCD4411H1Z9' });
  buyerUser.buyerId = buyerProfile._id;
  await buyerUser.save();

  const [farm1, farm2] = await Farm.create([
    { organizationId: org._id, farmerId: f1Profile._id, name: 'Green Valley Delta Plot', village: 'Bodhan', district: 'Nizamabad', areaAcres: 12, areaHectares: 4.86, soilType: 'Alluvial Clay Loam', irrigationType: 'Drip & Canal' },
    { organizationId: org._id, farmerId: f2Profile._id, name: 'Armoor Turmeric Estate', village: 'Armoor', district: 'Nizamabad', areaAcres: 8, areaHectares: 3.24, soilType: 'Red Sandy Loam' },
  ]);

  const plot1 = await LandPlot.create({ farmerId: f1Profile._id, farmId: farm1._id, plotCode: 'PLOT-01', areaAcres: 6, soilType: 'Alluvial Clay Loam', currentCropName: 'RICE' });
  const crop1 = await Crop.create({
    organizationId: org._id, farmerId: f1Profile._id, farmId: farm1._id, plotId: plot1._id,
    cropName: CropCategory.RICE, variety: 'Sona Masoori BPT-5204', sowingDate: new Date(Date.now() - 45 * 86400000),
    expectedHarvestDate: new Date(Date.now() + 70 * 86400000), cultivationAcres: 6, expectedYieldQtl: 145, stage: CropStage.FLOWERING,
  });

  await CropPlan.create({ farmerId: f1Profile._id, cropId: crop1._id, season: 'Kharif/Rabi 2026', seedQtyKg: 60 });
  await CropActivity.create({ farmerId: f1Profile._id, cropId: crop1._id, activityType: 'NPK Top Dressing', scheduledDate: new Date().toISOString().slice(0, 10) });
  await CropHealthRecord.create({ farmerId: f1Profile._id, cropId: crop1._id, officerId: agroUser._id, healthStatus: 'HEALTHY', advisoryNotes: 'Chlorophyll index strong; monitor stem borer traps.' });

  await SoilTest.create({ farmerId: f1Profile._id, farmId: farm1._id, plotId: plot1._id, ph: 6.5, nitrogen: 84, phosphorus: 46, potassium: 42, moisturePct: 36 });
  await WeatherRecord.create({ farmId: farm1._id, district: 'Nizamabad', temperatureC: 29, humidityPct: 68, rainfallMm: 12, windSpeedKmph: 11, condition: 'Partly Cloudy (Baseline Dev Snapshot)', isSimulated: true });
  await IrrigationRecord.create({ farmerId: f1Profile._id, farmId: farm1._id, method: 'Drip', waterUsedLiters: 4200, durationMinutes: 60 });

  await SensorDevice.create({
    farmerId: f1Profile._id, farmId: farm1._id, deviceId: 'ESP32-SOIL-101', sensorType: SensorType.SOIL_MOISTURE,
    mqttTopic: 'agricore/nizamabad/farm1/soil', moistureThresholdPct: 30, isOnline: true, isSimulatedDevice: true, lastSeenAt: new Date(),
  });
  await SensorReading.create({
    farmerId: f1Profile._id, deviceId: 'ESP32-SOIL-101', farmId: farm1._id, moisturePct: 35, temperatureC: 28.4, humidityPct: 67, soilPh: 6.5, waterLevelPct: 82,
    readingTimestamp: '2026-12-09T08:00:00Z', isSimulated: true,
  });

  const sup = await Supplier.create({ organizationId: org._id, name: 'Coromandel Agri Inputs', contactPerson: 'Mahesh', phone: '9000112233' });
  const prods = await InventoryProduct.create([
    { organizationId: org._id, sku: 'AG-SEED-5204', name: 'Sona Masoori Foundation Seed (25kg)', category: 'Seeds', unit: 'Bags', unitPrice: 1250, minStockLevel: 15 },
    { organizationId: org._id, sku: 'AG-FERT-UREA', name: 'Neem Coated Urea (45kg)', category: 'Fertilizers', unit: 'Bags', unitPrice: 280, minStockLevel: 40, regulatedProduct: true, labelInfo: 'Apply strictly per soil health card' },
    { organizationId: org._id, sku: 'AG-PEST-BIO1', name: 'Azadirachtin Neem Bio-Pesticide (1L)', category: 'Pesticides', unit: 'Bottles', unitPrice: 640, minStockLevel: 20, regulatedProduct: true, labelInfo: 'Follow 7-day pre-harvest interval' },
  ]);
  await Inventory.create([
    { organizationId: org._id, productId: prods[0]._id, availableQty: 120 },
    { organizationId: org._id, productId: prods[1]._id, availableQty: 260 },
    { organizationId: org._id, productId: prods[2]._id, availableQty: 45 },
  ]);
  await InventoryTransaction.create({ organizationId: org._id, productId: prods[0]._id, movementType: 'RECEIPT', qtyDelta: 120, balanceAfter: 120, referenceNumber: 'OPEN-01', actorId: invUser._id });
  await PurchaseOrder.create({ organizationId: org._id, poNumber: 'AGPO-2026-101', supplierId: sup._id, productId: prods[1]._id, quantity: 100, totalCost: 28000 });

  await Equipment.create([
    { organizationId: org._id, equipmentCode: 'EQ-TRAC-575', name: 'Mahindra 575 DI 4WD Tractor', category: 'Tractors', dailyRate: 2400, depositAmount: 3000 },
    { organizationId: org._id, equipmentCode: 'EQ-DRONE-10', name: 'AgriSpray 10L Autonomous Drone', category: 'Drone spraying equipment', dailyRate: 3500, depositAmount: 5000 },
  ]);

  const worker = await Worker.create({ organizationId: org._id, farmerId: f1Profile._id, userId: workerUser._id, workerCode: 'FW-01', fullName: 'Balaiah Shetty', skillType: 'Drip & Harvest', dailyWage: 600 });
  await Attendance.create({ organizationId: org._id, farmerId: f1Profile._id, workerId: worker._id, farmId: farm1._id, date: new Date().toISOString().slice(0, 10), status: 'PRESENT', wageEarned: 600 });
  await WorkTask.create({ organizationId: org._id, farmerId: f1Profile._id, workerId: worker._id, farmId: farm1._id, title: 'Inspect Bodhan Plot drip emitters', taskType: 'Irrigation' });

  await MarketplaceListing.create([
    { farmerId: f1Profile._id, cropName: 'RICE', variety: 'Sona Masoori Old Harvest', availableQtyQtl: 85, pricePerQtl: 3150, qualityGrade: 'Grade-A', pickupLocation: 'Bodhan Farm Warehouse' },
    { farmerId: f1Profile._id, cropName: 'MAIZE', variety: 'Yellow Hybrid Dry Grain', availableQtyQtl: 50, pricePerQtl: 2240, qualityGrade: 'FAQ', pickupLocation: 'Nizamabad Yard' },
  ]);

  await MarketPrice.create([
    { cropName: 'RICE (Paddy Common)', marketName: 'Nizamabad APMC', district: 'Nizamabad', state: 'Telangana', minPriceQtl: 2280, maxPriceQtl: 2420, modalPriceQtl: 2350, priceDate: '2026-12-08', dataSourceType: 'MANUALLY_ENTERED' },
    { cropName: 'MAIZE', marketName: 'Karimnagar Mandi', district: 'Karimnagar', state: 'Telangana', minPriceQtl: 2050, maxPriceQtl: 2290, modalPriceQtl: 2180, priceDate: '2026-12-08', dataSourceType: 'MANUALLY_ENTERED' },
  ]);

  await FarmIncome.create({ farmerId: f1Profile._id, cropName: 'RICE', category: 'CROP_SALES', amount: 185000, description: 'Earlier season paddy lot sale' });
  await FarmExpense.create([
    { farmerId: f1Profile._id, cropName: 'RICE', category: 'SEEDS', amount: 18500, description: 'Foundation paddy seed purchase' },
    { farmerId: f1Profile._id, cropName: 'RICE', category: 'FERTILIZERS', amount: 24000, description: 'Urea & DAP basal application' },
  ]);

  await GovernmentScheme.create([
    { schemeCode: 'PM-KISAN', title: 'PM-KISAN Samman Nidhi', scope: 'CENTRAL', description: 'Direct income support scheme reference for eligible landholding farmers.', eligibilitySummary: 'Small & marginal landholding farmer families as per official portal rules.', officialSourceUrl: 'https://pmkisan.gov.in/', lastVerifiedDate: '2026-12-01' },
    { schemeCode: 'PMFBY', title: 'Pradhan Mantri Fasal Bima Yojana', scope: 'CENTRAL', description: 'Crop insurance coverage reference against non-preventable natural risks.', eligibilitySummary: 'Notified crop cultivators in notified areas subject to portal cutoff dates.', officialSourceUrl: 'https://pmfby.gov.in/', lastVerifiedDate: '2026-12-01' },
  ]);

  await Notification.create({ userId: farmer1User._id, title: 'Soil Sensor Online', message: 'ESP32-SOIL-101 simulator reporting 35% moisture cleanly.', eventType: 'IOT_STATUS' });
  await SystemSetting.create({ key: 'WEATHER_MODE', value: 'DEV_BASELINE_FALLBACK' });
  await AuditLog.create({ organizationId: org._id, actorId: superAdmin._id, actorRole: UserRole.SUPER_ADMIN, action: 'PLATFORM_SEEDED', entityType: 'Organization', entityId: String(org._id), details: 'Seeded 45 collections across AGRICORE ERP' });

  console.log('[AGRICORE Seed] Seeded 8 roles, GreenValley FPO, 2 isolated farmers, crops, IoT sensors, marketplace & schemes.');
}
