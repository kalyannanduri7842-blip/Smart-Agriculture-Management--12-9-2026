import mongoose, { Document, Schema } from 'mongoose';
import { AccountStatus, UserRole } from '../constants/enums';

export interface IUser extends Document {
  organizationId?: mongoose.Types.ObjectId;
  farmerId?: mongoose.Types.ObjectId;
  buyerId?: mongoose.Types.ObjectId;
  fullName: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: UserRole;
  status: AccountStatus;
  refreshTokens: string[];
}

export const User = mongoose.model<IUser>(
  'User',
  new Schema<IUser>(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', index: true },
      buyerId: { type: Schema.Types.ObjectId, ref: 'Buyer' },
      fullName: { type: String, required: true, trim: true },
      email: { type: String, required: true, unique: true, lowercase: true, trim: true },
      phone: String,
      passwordHash: { type: String, required: true },
      role: { type: String, enum: Object.values(UserRole), required: true, index: true },
      status: { type: String, enum: Object.values(AccountStatus), default: AccountStatus.ACTIVE },
      refreshTokens: { type: [String], default: [] },
    },
    { timestamps: true }
  )
);

export const Role = mongoose.model('Role', new Schema({ name: { type: String, required: true, unique: true }, description: String }, { timestamps: true }));
export const Permission = mongoose.model('Permission', new Schema({ roleName: { type: String, required: true, index: true }, module: String, actions: [String] }, { timestamps: true }));

export const Organization = mongoose.model(
  'Organization',
  new Schema(
    {
      name: { type: String, required: true },
      code: { type: String, required: true, unique: true, uppercase: true },
      orgType: { type: String, default: 'FPO_COOPERATIVE' },
      district: String,
      state: String,
      email: String,
      subscriptionPlan: { type: String, default: 'ENTERPRISE' },
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const Farmer = mongoose.model(
  'Farmer',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      userId: { type: Schema.Types.ObjectId, ref: 'User' },
      fullName: { type: String, required: true },
      village: String,
      mandal: String,
      district: String,
      state: String,
      phone: String,
      totalAcres: { type: Number, default: 0 },
    },
    { timestamps: true }
  )
);

export const AgriculturalOfficer = mongoose.model(
  'AgriculturalOfficer',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      specialization: { type: String, default: 'Soil & Crop Pathology' },
      assignedDistrict: String,
    },
    { timestamps: true }
  )
);

export const Buyer = mongoose.model(
  'Buyer',
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      businessName: { type: String, required: true },
      gstin: String,
      city: String,
      rating: { type: Number, default: 4.8 },
    },
    { timestamps: true }
  )
);

export const Worker = mongoose.model(
  'Worker',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', index: true },
      userId: { type: Schema.Types.ObjectId, ref: 'User' },
      workerCode: { type: String, required: true },
      fullName: { type: String, required: true },
      skillType: { type: String, default: 'Spraying & Harvesting' },
      dailyWage: { type: Number, default: 550, min: 0 },
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const Attendance = mongoose.model(
  'Attendance',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      farmerId: { type: Schema.Types.ObjectId, ref: 'Farmer', index: true },
      workerId: { type: Schema.Types.ObjectId, ref: 'Worker', required: true },
      farmId: { type: Schema.Types.ObjectId, ref: 'Farm' },
      date: { type: String, required: true },
      status: { type: String, enum: ['PRESENT', 'ABSENT', 'HALF_DAY', 'OVERTIME'], required: true },
      overtimeHours: { type: Number, default: 0 },
      wageEarned: { type: Number, default: 0 },
    },
    { timestamps: true }
  )
);

export const AuditLog = mongoose.model(
  'AuditLog',
  new Schema(
    {
      organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', index: true },
      actorId: { type: Schema.Types.ObjectId, ref: 'User' },
      actorRole: String,
      action: { type: String, required: true },
      entityType: { type: String, required: true },
      entityId: String,
      details: String,
    },
    { timestamps: true }
  )
);

export const SystemSetting = mongoose.model(
  'SystemSetting',
  new Schema({ key: { type: String, required: true, unique: true }, value: Schema.Types.Mixed }, { timestamps: true })
);
