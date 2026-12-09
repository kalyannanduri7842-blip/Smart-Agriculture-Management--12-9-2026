import mongoose, { Schema } from 'mongoose';
import { OrderStatus, PaymentStatus } from '../constants/enums';

export const HarvestRecord = mongoose.model(
  'HarvestRecord',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      cropId: { type: Schema.Types.ObjectId, ref: 'Crop', required: true },
      harvestDate: { type: String, required: true },
      actualYieldQtl: { type: Number, required: true, min: 0 },
      qualityGrade: { type: String, default: 'Grade-A' },
      moisturePct: { type: Number, default: 12.5 },
      wastageQtl: { type: Number, default: 0 },
      storageLocation: String,
    },
    { timestamps: true }
  )
);

export const MarketplaceListing = mongoose.model(
  'MarketplaceListing',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      cropName: { type: String, required: true },
      variety: String,
      availableQtyQtl: { type: Number, required: true, min: 0 },
      pricePerQtl: { type: Number, required: true, min: 1 },
      qualityGrade: { type: String, default: 'Grade-A' },
      pickupLocation: { type: String, required: true },
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const AgriculturalOrder = mongoose.model(
  'AgriculturalOrder',
  new Schema(
    {
      orderNumber: { type: String, required: true, unique: true },
      listingId: { type: Schema.Types.ObjectId, ref: 'MarketplaceListing', required: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      buyerId: { type: Schema.Types.ObjectId, ref: 'Buyer', required: true, index: true },
      quantityQtl: { type: Number, required: true, min: 1 },
      totalAmount: { type: Number, required: true, min: 0 },
      status: { type: String, enum: Object.values(OrderStatus), default: OrderStatus.PENDING },
    },
    { timestamps: true }
  )
);

export const Payment = mongoose.model(
  'Payment',
  new Schema(
    {
      orderId: { type: Schema.Types.ObjectId, ref: 'AgriculturalOrder' },
      bookingId: { type: Schema.Types.ObjectId, ref: 'EquipmentBooking' },
      payerId: { type: Schema.Types.ObjectId, ref: 'User' },
      provider: { type: String, default: 'AGRICORE_PAYMENT_SIMULATOR' },
      providerOrderId: { type: String, required: true },
      providerPaymentId: String,
      signature: String,
      amount: { type: Number, required: true, min: 0 },
      status: { type: String, enum: Object.values(PaymentStatus), default: PaymentStatus.PENDING },
      isSimulated: { type: Boolean, default: true },
      paidAt: Date,
    },
    { timestamps: true }
  )
);

export const Delivery = mongoose.model(
  'Delivery',
  new Schema(
    {
      orderId: { type: Schema.Types.ObjectId, ref: 'AgriculturalOrder', required: true, index: true },
      workerId: { type: Schema.Types.ObjectId, ref: 'User' },
      pickupLocation: String,
      dropLocation: String,
      status: { type: String, default: 'ASSIGNED' },
      deliveredAt: Date,
    },
    { timestamps: true }
  )
);

export const MarketPrice = mongoose.model(
  'MarketPrice',
  new Schema(
    {
      cropName: { type: String, required: true, index: true },
      marketName: { type: String, required: true },
      district: String,
      state: String,
      minPriceQtl: Number,
      maxPriceQtl: Number,
      modalPriceQtl: Number,
      priceDate: String,
      dataSourceType: { type: String, enum: ['LIVE_API', 'LAST_AVAILABLE', 'HISTORICAL', 'MANUALLY_ENTERED'], default: 'MANUALLY_ENTERED' },
    },
    { timestamps: true }
  )
);

export const FarmIncome = mongoose.model(
  'FarmIncome',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      cropName: String,
      category: { type: String, enum: ['CROP_SALES', 'EQUIPMENT_RENTAL', 'OTHER'], default: 'CROP_SALES' },
      amount: { type: Number, required: true, min: 0 },
      description: String,
      recordedDate: { type: String, default: () => new Date().toISOString().slice(0, 10) },
    },
    { timestamps: true }
  )
);

export const FarmExpense = mongoose.model(
  'FarmExpense',
  new Schema(
    {
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      cropName: String,
      category: { type: String, enum: ['SEEDS', 'FERTILIZERS', 'PESTICIDES', 'LABOR', 'IRRIGATION', 'RENTAL', 'OTHER'], required: true },
      amount: { type: Number, required: true, min: 0 },
      description: String,
      recordedDate: { type: String, default: () => new Date().toISOString().slice(0, 10) },
    },
    { timestamps: true }
  )
);

export const GovernmentScheme = mongoose.model(
  'GovernmentScheme',
  new Schema(
    {
      schemeCode: { type: String, required: true, unique: true },
      title: { type: String, required: true },
      scope: { type: String, enum: ['CENTRAL', 'STATE'], default: 'CENTRAL' },
      state: String,
      description: String,
      eligibilitySummary: String,
      officialSourceUrl: String,
      lastVerifiedDate: String,
      requiresVerificationNotice: { type: String, default: 'Information requires verification on official portal before application.' },
    },
    { timestamps: true }
  )
);

export const Notification = mongoose.model(
  'Notification',
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      title: { type: String, required: true },
      message: { type: String, required: true },
      eventType: { type: String, default: 'AGRI_ALERT' },
      isRead: { type: Boolean, default: false },
    },
    { timestamps: true }
  )
);

export const SupportTicket = mongoose.model(
  'SupportTicket',
  new Schema(
    {
      ticketNumber: { type: String, required: true, unique: true },
      userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      subject: { type: String, required: true },
      description: String,
      status: { type: String, default: 'OPEN' },
    },
    { timestamps: true }
  )
);

export const Review = mongoose.model(
  'Review',
  new Schema(
    {
      orderId: { type: Schema.Types.ObjectId, ref: 'AgriculturalOrder', required: true },
      buyerId: { type: Schema.Types.ObjectId, ref: 'Buyer', required: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true },
      rating: { type: Number, required: true, min: 1, max: 5 },
      comment: String,
    },
    { timestamps: true }
  )
);
