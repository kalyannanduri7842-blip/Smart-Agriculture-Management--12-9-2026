import { Router } from 'express';
import { UserRole } from '../constants/enums';
import * as ctrl from '../controllers/agricoreController';
import { authenticate, authorize } from '../middlewares/authMiddleware';

const router = Router();

router.get('/health', ctrl.health);
router.post('/auth/login', ctrl.login);
router.post('/auth/refresh', ctrl.refresh);
router.post('/auth/register-farmer', ctrl.registerFarmer);
router.get('/catalog', ctrl.getPublicCatalog);

// IoT Sensor HTTP/MQTT ingestion bridge
router.post('/iot/telemetry', ctrl.ingestTelemetry);

router.use(authenticate);

// Farms, Crops, Soil, AI Recommendations & Disease
router.get('/farms', ctrl.getMyFarmsAndCrops);
router.get('/farms/:id', ctrl.getFarmById);
router.post('/farms', authorize(UserRole.FARMER), ctrl.createFarm);
router.post('/crops', authorize(UserRole.FARMER, UserRole.AGRONOMIST), ctrl.createCrop);
router.post('/harvests', authorize(UserRole.FARMER), ctrl.addHarvest);
router.post('/ai/recommend-crop', authorize(UserRole.FARMER, UserRole.AGRONOMIST), ctrl.recommendCrop);
router.post('/ai/disease-screen', authorize(UserRole.FARMER, UserRole.AGRONOMIST), ctrl.analyzeDisease);
router.post('/agronomist/advisory', authorize(UserRole.AGRONOMIST, UserRole.ORG_ADMIN, UserRole.SUPER_ADMIN), ctrl.postAgronomistAdvisory);

// IoT & Irrigation
router.get('/iot/overview', ctrl.iotOverview);
router.post('/irrigation', authorize(UserRole.FARMER, UserRole.FIELD_WORKER), ctrl.logIrrigation);

// Inventory & Equipment
router.get('/inventory/overview', ctrl.inventoryOverview);
router.post('/inventory/po', authorize(UserRole.INVENTORY_MANAGER, UserRole.ORG_ADMIN), ctrl.createInvPO);
router.post('/inventory/po/:id/receive', authorize(UserRole.INVENTORY_MANAGER, UserRole.ORG_ADMIN), ctrl.receiveInvPO);
router.post('/inventory/issue', authorize(UserRole.INVENTORY_MANAGER, UserRole.FARMER, UserRole.FIELD_WORKER), ctrl.issueInvProduct);

router.get('/equipment/overview', ctrl.equipmentOverview);
router.post('/equipment/book', authorize(UserRole.FARMER), ctrl.bookEquipment);
router.patch('/equipment/bookings/:id', authorize(UserRole.EQUIPMENT_MANAGER, UserRole.ORG_ADMIN), ctrl.updateBookingStatus);

// Workforce & Field Delivery
router.get('/workforce/overview', ctrl.workforceOverview);
router.post('/workforce/attendance', authorize(UserRole.FARMER, UserRole.FIELD_WORKER, UserRole.ORG_ADMIN), ctrl.markWorkerAttendance);
router.patch('/deliveries/:id/confirm', authorize(UserRole.BUYER, UserRole.FIELD_WORKER, UserRole.SUPER_ADMIN), ctrl.confirmDelivery);

// Marketplace & Finance
router.get('/marketplace/overview', ctrl.marketplaceOverview);
router.post('/marketplace/listings', authorize(UserRole.FARMER), ctrl.createMarketplaceListing);
router.post('/marketplace/orders', authorize(UserRole.BUYER), ctrl.createOrder);
router.post('/payments/verify', ctrl.verifyOrderPayment);

router.get('/finance/overview', ctrl.financeAndSchemes);
router.post('/finance/expenses', authorize(UserRole.FARMER), ctrl.recordExpense);
router.get('/analytics', ctrl.analytics);

// Notifications, Support & Governance
router.get('/notifications', ctrl.notifications);
router.post('/notifications/read-all', ctrl.notifications);
router.get('/support/tickets', ctrl.supportAndReview);
router.post('/support/tickets', ctrl.supportAndReview);
router.post('/reviews', authorize(UserRole.BUYER), ctrl.supportAndReview);

router.get('/admin/governance', authorize(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN), ctrl.governance);

export default router;
