import { BookingStatus, PaymentStatus } from '../constants/enums';
import { notifyUser } from '../integrations/notificationService';
import { razorpayGateway } from '../integrations/razorpayService';
import { AuthContext } from '../middlewares/authMiddleware';
import {
  Attendance,
  Equipment,
  EquipmentBooking,
  Farm,
  Farmer,
  Inventory,
  InventoryProduct,
  InventoryTransaction,
  IrrigationRecord,
  PurchaseOrder,
  SensorDevice,
  SensorReading,
  Supplier,
  Worker,
  WorkTask,
} from '../models';
import { emitSocket } from '../sockets/socketManager';
import { BadRequestError, ConflictError, NotFoundError } from '../utils/errors';

export async function ingestSensorReading(
  input: { deviceId: string; moisturePct: number; temperatureC: number; humidityPct: number; soilPh?: number; waterLevelPct?: number; readingTimestamp?: string; isSimulated?: boolean }
) {
  const device = await SensorDevice.findOne({ deviceId: input.deviceId });
  if (!device) throw new NotFoundError(`Sensor device ${input.deviceId} not registered`);

  const ts = input.readingTimestamp || new Date().toISOString();
  const duplicate = await SensorReading.findOne({ deviceId: device.deviceId, readingTimestamp: ts });
  if (duplicate) throw new ConflictError('Duplicate IoT telemetry timestamp ignored cleanly');

  device.isOnline = true;
  device.lastSeenAt = new Date();
  await device.save();

  const reading = await SensorReading.create({
    farmerId: device.farmerId,
    deviceId: device.deviceId,
    farmId: device.farmId,
    moisturePct: input.moisturePct,
    temperatureC: input.temperatureC,
    humidityPct: input.humidityPct,
    soilPh: input.soilPh || 6.6,
    waterLevelPct: input.waterLevelPct || 75,
    readingTimestamp: ts,
    isSimulated: input.isSimulated ?? true,
  });

  emitSocket(`farmer:${String(device.farmerId)}`, 'sensor:reading', reading);

  let thresholdAlertTriggered = false;
  if (input.moisturePct < device.moistureThresholdPct) {
    thresholdAlertTriggered = true;
    const farmer = await Farmer.findById(device.farmerId);
    if (farmer?.userId) {
      await notifyUser({
        userId: String(farmer.userId),
        farmerRoomId: String(farmer._id),
        title: 'Low Soil Moisture Alert',
        message: `Sensor ${device.deviceId} reported ${input.moisturePct}% moisture (threshold ${device.moistureThresholdPct}%). Review irrigation schedule.`,
        eventType: 'IRRIGATION_THRESHOLD',
      });
    }
  }

  return { reading, thresholdAlertTriggered };
}

export async function logIrrigationSession(
  actor: AuthContext,
  input: { farmId: string; waterUsedLiters: number; durationMinutes?: number; method?: string; notes?: string }
) {
  const farm = await Farm.findById(input.farmId);
  if (!farm) throw new NotFoundError('Farm not found');
  return IrrigationRecord.create({
    farmerId: farm.farmerId,
    farmId: farm._id,
    waterUsedLiters: input.waterUsedLiters,
    durationMinutes: input.durationMinutes || 45,
    method: input.method || farm.irrigationType,
    notes: input.notes || 'Manual drip valve run recorded',
  });
}

export async function createInventoryPO(
  _actor: AuthContext,
  input: { productId: string; supplierId: string; quantity: number }
) {
  const prod = await InventoryProduct.findById(input.productId);
  if (!prod) throw new NotFoundError('Product not found');
  const sup = await Supplier.findById(input.supplierId);
  if (!sup) throw new NotFoundError('Supplier not found');

  return PurchaseOrder.create({
    organizationId: prod.organizationId,
    poNumber: `AGPO-${Date.now().toString().slice(-6)}`,
    supplierId: sup._id,
    productId: prod._id,
    quantity: input.quantity,
    totalCost: Math.round(prod.unitPrice * input.quantity * 100) / 100,
    status: 'ISSUED',
  });
}

export async function receiveInventoryPO(actor: AuthContext, poId: string) {
  const po = await PurchaseOrder.findById(poId);
  if (!po) throw new NotFoundError('Purchase order not found');
  if (po.status === 'RECEIVED') throw new ConflictError('Stock already received for PO');

  let inv = await Inventory.findOne({ productId: po.productId });
  if (!inv) {
    inv = await Inventory.create({ organizationId: po.organizationId, productId: po.productId, availableQty: 0 });
  }
  inv.availableQty += po.quantity;
  await inv.save();

  po.status = 'RECEIVED';
  await po.save();

  await InventoryTransaction.create({
    organizationId: po.organizationId,
    productId: po.productId,
    movementType: 'RECEIPT',
    qtyDelta: po.quantity,
    balanceAfter: inv.availableQty,
    referenceNumber: po.poNumber,
    actorId: actor.id,
  });

  return { purchaseOrder: po, inventory: inv };
}

export async function issueInventoryProduct(actor: AuthContext, input: { productId: string; quantity: number }) {
  if (input.quantity <= 0) throw new BadRequestError('Quantity must be positive');
  const inv = await Inventory.findOne({ productId: input.productId });
  if (!inv || inv.availableQty < input.quantity) {
    throw new BadRequestError(`Insufficient warehouse stock (${inv?.availableQty ?? 0} remaining). Negative stock prevented.`);
  }
  inv.availableQty -= input.quantity;
  await inv.save();

  await InventoryTransaction.create({
    organizationId: inv.organizationId,
    productId: inv.productId,
    movementType: 'ISSUE',
    qtyDelta: -input.quantity,
    balanceAfter: inv.availableQty,
    referenceNumber: `AGISS-${Date.now().toString().slice(-5)}`,
    actorId: actor.id,
  });
  return inv;
}

export async function bookEquipmentRental(
  actor: AuthContext,
  input: { equipmentId: string; farmId: string; startDate: string; endDate: string }
) {
  if (!actor.farmerId) throw new BadRequestError('Farmer profile required to book equipment');
  const eq = await Equipment.findById(input.equipmentId);
  if (!eq) throw new NotFoundError('Equipment not found');
  if (input.endDate < input.startDate) throw new BadRequestError('Return date cannot precede start date');

  const overlap = await EquipmentBooking.findOne({
    equipmentId: eq._id,
    status: { $in: [BookingStatus.REQUESTED, BookingStatus.APPROVED, BookingStatus.ACTIVE] },
    startDate: { $lte: input.endDate },
    endDate: { $gte: input.startDate },
  });
  if (overlap) {
    throw new ConflictError(`Overlapping equipment booking exists between ${overlap.startDate} and ${overlap.endDate}`);
  }

  const days = Math.max(1, Math.round((new Date(input.endDate).getTime() - new Date(input.startDate).getTime()) / 86400000) + 1);
  const totalRentAmount = Math.round(eq.dailyRate * days);

  const booking = await EquipmentBooking.create({
    equipmentId: eq._id,
    farmerId: actor.farmerId,
    farmId: input.farmId,
    startDate: input.startDate,
    endDate: input.endDate,
    totalRentAmount,
    status: BookingStatus.REQUESTED,
    paymentStatus: PaymentStatus.PENDING,
  });
  razorpayGateway.createOrder(`EQ-${String(booking._id).slice(-5)}`, totalRentAmount);
  return booking;
}

export async function approveOrCompleteEquipmentBooking(bookingId: string, status: BookingStatus) {
  const b = await EquipmentBooking.findByIdAndUpdate(bookingId, { status, ...(status === BookingStatus.COMPLETED ? { paymentStatus: PaymentStatus.PAID } : {}) }, { new: true });
  if (!b) throw new NotFoundError('Booking not found');
  if (status === BookingStatus.APPROVED || status === BookingStatus.ACTIVE) {
    await Equipment.findByIdAndUpdate(b.equipmentId, { status: 'RENTED' });
  } else if (status === BookingStatus.COMPLETED) {
    await Equipment.findByIdAndUpdate(b.equipmentId, { status: 'AVAILABLE' });
  }
  return b;
}

export async function recordWorkerAttendanceAndTask(
  actor: AuthContext,
  input: { workerId: string; farmId: string; status: 'PRESENT' | 'ABSENT' | 'HALF_DAY' | 'OVERTIME'; overtimeHours?: number; taskTitle?: string }
) {
  const worker = await Worker.findById(input.workerId);
  if (!worker) throw new NotFoundError('Worker not found');
  const mult = input.status === 'ABSENT' ? 0 : input.status === 'HALF_DAY' ? 0.5 : 1;
  const wage = Math.round(worker.dailyWage * mult) + (input.overtimeHours || 0) * 75;

  const att = await Attendance.create({
    organizationId: worker.organizationId,
    farmerId: worker.farmerId || actor.farmerId,
    workerId: worker._id,
    farmId: input.farmId,
    date: new Date().toISOString().slice(0, 10),
    status: input.status,
    overtimeHours: input.overtimeHours || 0,
    wageEarned: wage,
  });

  if (input.taskTitle) {
    await WorkTask.create({
      farmerId: worker.farmerId || actor.farmerId,
      workerId: worker._id,
      farmId: input.farmId,
      title: input.taskTitle,
      status: 'COMPLETED',
    });
  }
  return att;
}
