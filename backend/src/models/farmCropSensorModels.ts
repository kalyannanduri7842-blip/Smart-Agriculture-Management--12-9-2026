import mongoose, { Schema } from 'mongoose';
import { CropCategory, CropStage, SensorType } from '../constants/enums';

export const Farm = mongoose.model(
  'Farm',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      name: { type: String, required: true },
      village: String,
      mandal: String,
      district: { type: String, required: true },
      state: { type: String, default: 'Telangana' },
      pincode: String,
      coordinates: { lat: Number, lng: Number },
      areaAcres: { type: Number, required: true, min: 0.1 },
      areaHectares: { type: Number, required: true },
      soilType: { type: String, default: 'Black Cotton Clay Loam' },
      irrigationType: { type: String, default: 'Drip & Borewell' },
      waterSource: { type: String, default: 'Canal & Borewell' },
      isDeleted: { type: Boolean, default: false },
    },
    { timestamps: true }
  )
);

export const LandPlot = mongoose.model(
  'LandPlot',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', required: true, index: true },
      plotCode: { type: String, required: true },
      areaAcres: { type: Number, required: true },
      soilType: String,
      currentCropName: String,
    },
    { timestamps: true }
  )
);

export const Crop = mongoose.model(
  'Crop',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', required: true },
      plotId: { type: Schema.Types.ObjectId, ref: 'LandPlot' },
      cropName: { type: String, enum: Object.values(CropCategory), required: true },
      variety: { type: String, required: true },
      sowingDate: Date,
      expectedHarvestDate: Date,
      cultivationAcres: { type: Number, default: 2 },
      expectedYieldQtl: { type: Number, default: 40 },
      stage: { type: String, enum: Object.values(CropStage), default: CropStage.VEGETATIVE },
    },
    { timestamps: true }
  )
);

export const CropPlan = mongoose.model(
  'CropPlan',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true },
      cropId: { type: Schema.Types.ObjectId, ref: 'Crop', required: true },
      season: { type: String, default: 'Rabi 2026' },
      seedQtyKg: Number,
      notes: String,
    },
    { timestamps: true }
  )
);

export const CropActivity = mongoose.model(
  'CropActivity',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      cropId: { type: Schema.Types.ObjectId, ref: 'Crop', required: true },
      activityType: { type: String, required: true },
      scheduledDate: String,
      status: { type: String, enum: ['PENDING', 'COMPLETED'], default: 'PENDING' },
      notes: String,
    },
    { timestamps: true }
  )
);

export const CropHealthRecord = mongoose.model(
  'CropHealthRecord',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true },
      cropId: { type: Schema.Types.ObjectId, ref: 'Crop', required: true },
      officerId: { type: Schema.Types.ObjectId, ref: 'User' },
      healthStatus: { type: String, default: 'HEALTHY' },
      observations: String,
      advisoryNotes: String,
    },
    { timestamps: true }
  )
);

export const SoilTest = mongoose.model(
  'SoilTest',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', required: true },
      plotId: { type: Schema.Types.ObjectId, ref: 'LandPlot' },
      ph: { type: Number, required: true, min: 3, max: 10 },
      nitrogen: { type: Number, required: true, min: 0 },
      phosphorus: { type: Number, required: true, min: 0 },
      potassium: { type: Number, required: true, min: 0 },
      organicCarbonPct: { type: Number, default: 0.68 },
      moisturePct: { type: Number, default: 34 },
      labName: { type: String, default: 'Telangana Regional Soil Lab' },
      testedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
  )
);

export const WeatherRecord = mongoose.model(
  'WeatherRecord',
  new Schema(
    {
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', index: true },
      district: { type: String, required: true },
      temperatureC: Number,
      humidityPct: Number,
      rainfallMm: Number,
      windSpeedKmph: Number,
      condition: String,
      alertLevel: { type: String, default: 'NORMAL' },
      providerSource: { type: String, default: 'MANUAL_DEV_BASELINE' },
      isSimulated: { type: Boolean, default: true },
      observedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
  )
);

export const IrrigationRecord = mongoose.model(
  'IrrigationRecord',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', required: true },
      method: { type: String, default: 'Drip' },
      waterUsedLiters: { type: Number, required: true, min: 0 },
      durationMinutes: Number,
      triggeredByAlert: { type: Boolean, default: false },
      notes: String,
    },
    { timestamps: true }
  )
);

export const SensorDevice = mongoose.model(
  'SensorDevice',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', required: true },
      deviceId: { type: String, required: true, unique: true },
      sensorType: { type: String, enum: Object.values(SensorType), required: true },
      mqttTopic: { type: String, required: true },
      moistureThresholdPct: { type: Number, default: 28 },
      isOnline: { type: Boolean, default: false },
      isSimulatedDevice: { type: Boolean, default: true },
      lastSeenAt: Date,
    },
    { timestamps: true }
  )
);

export const SensorReading = mongoose.model(
  'SensorReading',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      deviceId: { type: String, required: true, index: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', required: true },
      moisturePct: Number,
      temperatureC: Number,
      humidityPct: Number,
      soilPh: Number,
      waterLevelPct: Number,
      readingTimestamp: { type: String, required: true },
      isSimulated: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const MLRecommendation = mongoose.model(
  'MLRecommendation',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm' },
      inputs: Schema.Types.Mixed,
      candidates: [{ crop: String, suitabilityScore: Number, reason: String }],
      confidence: Number,
      modelVersion: String,
      disclaimer: String,
      agronomistReviewRequested: { type: Boolean, default: false },
    },
    { timestamps: true }
  )
);

export const DiseaseAnalysis = mongoose.model(
  'DiseaseAnalysis',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      cropId: { type: Schema.Types.ObjectId, ref: 'Crop' },
      cropType: { type: String, required: true },
      imageFilename: String,
      predictedClass: String,
      confidence: Number,
      precautionaryNotes: String,
      expertReferralRecommended: { type: Boolean, default: true },
      agronomistNotes: String,
    },
    { timestamps: true }
  )
);

export const WorkTask = mongoose.model(
  'WorkTask',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true },
      workerId: { type: Schema.Types.ObjectId, ref: 'Worker' },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', required: true },
      title: { type: String, required: true },
      taskType: { type: String, default: 'Irrigation' },
      status: { type: String, enum: ['ASSIGNED', 'IN_PROGRESS', 'COMPLETED'], default: 'ASSIGNED' },
      issueNotes: String,
    },
    { timestamps: true }
  )
);
