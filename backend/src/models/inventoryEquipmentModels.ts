import mongoose, { Schema } from 'mongoose';
import { BookingStatus } from '../constants/enums';

export const Supplier = mongoose.model(
  'Supplier',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      name: { type: String, required: true },
      contactPerson: String,
      phone: String,
      licenseNo: String,
    },
    { timestamps: true }
  )
);

export const InventoryProduct = mongoose.model(
  'InventoryProduct',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      sku: { type: String, required: true, unique: true },
      name: { type: String, required: true },
      category: { type: String, enum: ['Seeds', 'Fertilizers', 'Pesticides', 'Herbicides', 'Tools'], required: true },
      batchNumber: String,
      expiryDate: Date,
      unit: { type: String, default: 'Kg' },
      unitPrice: { type: Number, required: true, min: 0 },
      minStockLevel: { type: Number, default: 20 },
      regulatedProduct: { type: Boolean, default: false },
      labelInfo: String,
    },
    { timestamps: true }
  )
);

export const Inventory = mongoose.model(
  'Inventory',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      productId: { type: Schema.Types.ObjectId, ref: 'InventoryProduct', required: true, index: true },
      warehouseName: { type: String, default: 'Central Agri Depot' },
      availableQty: { type: Number, required: true, min: 0 },
    },
    { timestamps: true }
  )
);

export const InventoryTransaction = mongoose.model(
  'InventoryTransaction',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      productId: { type: Schema.Types.ObjectId, ref: 'InventoryProduct', required: true },
      movementType: { type: String, enum: ['RECEIPT', 'ISSUE', 'ADJUSTMENT'], required: true },
      qtyDelta: { type: Number, required: true },
      balanceAfter: { type: Number, required: true },
      referenceNumber: String,
      actorId: { type: Schema.Types.ObjectId, ref: 'User' },
    },
    { timestamps: true }
  )
);

export const PurchaseOrder = mongoose.model(
  'PurchaseOrder',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      poNumber: { type: String, required: true, unique: true },
      supplierId: { type: Schema.Types.ObjectId, ref: 'Supplier', required: true },
      productId: { type: Schema.Types.ObjectId, ref: 'InventoryProduct', required: true },
      quantity: { type: Number, required: true, min: 1 },
      totalCost: { type: Number, required: true },
      status: { type: String, enum: ['ISSUED', 'RECEIVED'], default: 'ISSUED' },
    },
    { timestamps: true }
  )
);

export const Equipment = mongoose.model(
  'Equipment',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      equipmentCode: { type: String, required: true, unique: true },
      name: { type: String, required: true },
      category: { type: String, required: true },
      dailyRate: { type: Number, required: true, min: 0 },
      depositAmount: { type: Number, default: 2500 },
      operatorIncluded: { type: Boolean, default: true },
      status: { type: String, enum: ['AVAILABLE', 'MAINTENANCE', 'RENTED'], default: 'AVAILABLE' },
    },
    { timestamps: true }
  )
);

export const EquipmentBooking = mongoose.model(
  'EquipmentBooking',
  new Schema(
    {
      equipmentId: { type: Schema.Types.ObjectId, ref: 'Equipment', required: true, index: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', required: true, index: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm', required: true },
      startDate: { type: String, required: true },
      endDate: { type: String, required: true },
      totalRentAmount: { type: Number, required: true },
      status: { type: String, enum: Object.values(BookingStatus), default: BookingStatus.REQUESTED },
      paymentStatus: { type: String, default: 'PENDING' },
    },
    { timestamps: true }
  )
);

export const EquipmentMaintenance = mongoose.model(
  'EquipmentMaintenance',
  new Schema(
    {
      equipmentId: { type: Schema.Types.ObjectId, ref: 'Equipment', required: true },
      description: String,
      cost: { type: Number, default: 0 },
      servicedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
  )
);
