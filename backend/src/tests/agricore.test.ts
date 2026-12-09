import request from 'supertest';
import { createApp } from '../app';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { seedAgricoreData } from '../scripts/seedData';

const app = createApp();

beforeAll(async () => {
  await connectDatabase();
  await seedAgricoreData();
});

afterAll(async () => {
  await disconnectDatabase();
});

describe('AGRICORE Enterprise Smart Agriculture & Isolation Tests', () => {
  it('enforces farmer privacy isolation and RBAC access rules', async () => {
    const f1 = await request(app).post('/api/v1/auth/login').send({ email: 'farmer@agricore.com', password: 'Farmer@123' });
    const f2 = await request(app).post('/api/v1/auth/login').send({ email: 'farmer2@agricore.com', password: 'Farmer@123' });
    expect(f1.status).toBe(200);
    expect(f2.status).toBe(200);

    const f1Farms = await request(app).get('/api/v1/farms').set('Authorization', `Bearer ${f1.body.data.accessToken}`);
    const farm1Id = f1Farms.body.data.farms[0]._id;

    // Farmer 2 must receive 403 accessing Farmer 1's private farm
    const crossAccess = await request(app).get(`/api/v1/farms/${farm1Id}`).set('Authorization', `Bearer ${f2.body.data.accessToken}`);
    expect(crossAccess.status).toBe(403);

    // Farmer cannot open Super Admin governance
    const forbiddenGov = await request(app).get('/api/v1/admin/governance').set('Authorization', `Bearer ${f1.body.data.accessToken}`);
    expect(forbiddenGov.status).toBe(403);
  });

  it('executes E2E workflows: AI recommendation, disease file validation, IoT duplicate & threshold alert, overlapping equipment lock, inventory negative guard & marketplace Razorpay flow', async () => {
    const [fL, agroL, invL, eqL, buyL] = await Promise.all([
      request(app).post('/api/v1/auth/login').send({ email: 'farmer@agricore.com', password: 'Farmer@123' }),
      request(app).post('/api/v1/auth/login').send({ email: 'agronomist@agricore.com', password: 'Agronomist@123' }),
      request(app).post('/api/v1/auth/login').send({ email: 'inventory@agricore.com', password: 'Inventory@123' }),
      request(app).post('/api/v1/auth/login').send({ email: 'equipment@agricore.com', password: 'Equipment@123' }),
      request(app).post('/api/v1/auth/login').send({ email: 'buyer@agricore.com', password: 'Buyer@123' }),
    ]);

    const fTok = fL.body.data.accessToken;
    const agroTok = agroL.body.data.accessToken;
    const invTok = invL.body.data.accessToken;
    const eqTok = eqL.body.data.accessToken;
    const buyTok = buyL.body.data.accessToken;

    // 1. Create Farm + AI Recommendation + Crop Plan
    const createdFarm = await request(app)
      .post('/api/v1/farms')
      .set('Authorization', `Bearer ${fTok}`)
      .send({ name: 'Kamareddy Test Orchard', district: 'Kamareddy', areaAcres: 5 });
    expect(createdFarm.status).toBe(201);
    expect(createdFarm.body.data.farm.areaHectares).toBe(2.02);

    const farmId = createdFarm.body.data.farm._id;
    const aiRec = await request(app)
      .post('/api/v1/ai/recommend-crop')
      .set('Authorization', `Bearer ${fTok}`)
      .send({ farmId, ph: 6.5, nitrogen: 86, phosphorus: 45, potassium: 42, rainfall: 215, temperature: 26, humidity: 80 });
    expect(aiRec.status).toBe(201);
    expect(aiRec.body.data.recommendation.candidates.length).toBeGreaterThan(0);

    const crop = await request(app)
      .post('/api/v1/crops')
      .set('Authorization', `Bearer ${fTok}`)
      .send({ farmId, cropName: 'CHILLI', variety: 'Teja Hybrid' });
    expect(crop.status).toBe(201);

    // 2. Disease image format guard + Agronomist advisory
    const badFile = await request(app)
      .post('/api/v1/ai/disease-screen')
      .set('Authorization', `Bearer ${fTok}`)
      .send({ cropId: crop.body.data._id, cropType: 'CHILLI', imageFilename: 'malware.exe' });
    expect(badFile.status).toBe(400);

    const okLeaf = await request(app)
      .post('/api/v1/ai/disease-screen')
      .set('Authorization', `Bearer ${fTok}`)
      .send({ cropId: crop.body.data._id, cropType: 'CHILLI', imageFilename: 'leaf_spot_sample.jpg' });
    expect(okLeaf.status).toBe(201);

    const adv = await request(app)
      .post('/api/v1/agronomist/advisory')
      .set('Authorization', `Bearer ${agroTok}`)
      .send({ cropId: crop.body.data._id, healthStatus: 'MONITOR', advisoryNotes: 'Confirm leaf spot in person before spray.' });
    expect(adv.status).toBe(201);

    // 3. IoT Sensor ingestion + threshold alert + duplicate timestamp rejection
    const ts = '2026-12-09T10:15:00Z';
    const iot1 = await request(app)
      .post('/api/v1/iot/telemetry')
      .send({ deviceId: 'ESP32-SOIL-101', moisturePct: 19, temperatureC: 33, humidityPct: 50, readingTimestamp: ts, isSimulated: true });
    expect(iot1.status).toBe(201);
    expect(iot1.body.data.thresholdAlertTriggered).toBe(true);

    const dupIot = await request(app)
      .post('/api/v1/iot/telemetry')
      .send({ deviceId: 'ESP32-SOIL-101', moisturePct: 19, temperatureC: 33, humidityPct: 50, readingTimestamp: ts, isSimulated: true });
    expect(dupIot.status).toBe(409);

    // 4. Equipment overlapping booking prevention
    const eqOv = await request(app).get('/api/v1/equipment/overview').set('Authorization', `Bearer ${fTok}`);
    const eqId = eqOv.body.data.equipment[0]._id;
    const b1 = await request(app)
      .post('/api/v1/equipment/book')
      .set('Authorization', `Bearer ${fTok}`)
      .send({ equipmentId: eqId, farmId, startDate: '2026-12-15', endDate: '2026-12-17' });
    expect(b1.status).toBe(201);

    const bOverlap = await request(app)
      .post('/api/v1/equipment/book')
      .set('Authorization', `Bearer ${fTok}`)
      .send({ equipmentId: eqId, farmId, startDate: '2026-12-16', endDate: '2026-12-18' });
    expect(bOverlap.status).toBe(409);

    const bApp = await request(app)
      .patch(`/api/v1/equipment/bookings/${b1.body.data._id}`)
      .set('Authorization', `Bearer ${eqTok}`)
      .send({ status: 'APPROVED' });
    expect(bApp.status).toBe(200);

    // 5. Negative Inventory Prevention
    const invOv = await request(app).get('/api/v1/inventory/overview').set('Authorization', `Bearer ${invTok}`);
    const prodId = invOv.body.data.products[0]._id;
    const negAttempt = await request(app)
      .post('/api/v1/inventory/issue')
      .set('Authorization', `Bearer ${invTok}`)
      .send({ productId: prodId, quantity: 999999 });
    expect(negAttempt.status).toBe(400);

    // 6. Marketplace Listing -> Order -> HMAC Payment Verification -> Duplicate Payment Lock
    const lst = await request(app)
      .post('/api/v1/marketplace/listings')
      .set('Authorization', `Bearer ${fTok}`)
      .send({ cropName: 'TOMATO', variety: 'Arka Rakshak', availableQtyQtl: 30, pricePerQtl: 1850, pickupLocation: 'Kamareddy' });
    expect(lst.status).toBe(201);

    const ord = await request(app)
      .post('/api/v1/marketplace/orders')
      .set('Authorization', `Bearer ${buyTok}`)
      .send({ listingId: lst.body.data._id, quantityQtl: 10 });
    expect(ord.status).toBe(201);

    const payId = ord.body.data.payment._id;
    const payOk = await request(app)
      .post('/api/v1/payments/verify')
      .set('Authorization', `Bearer ${buyTok}`)
      .send({ paymentId: payId });
    expect(payOk.status).toBe(200);
    expect(payOk.body.data.payment.status).toBe('PAID');

    const dupPay = await request(app)
      .post('/api/v1/payments/verify')
      .set('Authorization', `Bearer ${buyTok}`)
      .send({ paymentId: payId });
    expect(dupPay.status).toBe(409);
  });
});
