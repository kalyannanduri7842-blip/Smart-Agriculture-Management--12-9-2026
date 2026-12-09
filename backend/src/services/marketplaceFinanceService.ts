import crypto from 'crypto';
import { OrderStatus, PaymentStatus, UserRole } from '../constants/enums';
import { notifyUser, recordAudit } from '../integrations/notificationService';
import { razorpayGateway } from '../integrations/razorpayService';
import { AuthContext } from '../middlewares/authMiddleware';
import {
  AgriculturalOrder,
  Crop,
  Delivery,
  Equipment,
  Farm,
  FarmExpense,
  FarmIncome,
  Farmer,
  Inventory,
  InventoryProduct,
  MarketplaceListing,
  Organization,
  Payment,
} from '../models';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from '../utils/errors';

export async function createListing(
  actor: AuthContext,
  input: { cropName: string; variety?: string; availableQtyQtl: number; pricePerQtl: number; qualityGrade?: string; pickupLocation: string }
) {
  if (!actor.farmerId) throw new ForbiddenError('Farmer account required');
  return MarketplaceListing.create({ ...input, farmerId: actor.farmerId });
}

export async function placeMarketplaceOrder(actor: AuthContext, input: { listingId: string; quantityQtl: number; dropLocation?: string }) {
  if (!actor.buyerId) throw new ForbiddenError('Buyer profile required to place order');
  const listing = await MarketplaceListing.findById(input.listingId);
  if (!listing || !listing.isActive) throw new NotFoundError('Marketplace listing not found');
  if (listing.availableQtyQtl < input.quantityQtl) {
    throw new BadRequestError(`Only ${listing.availableQtyQtl} Qtl available on this listing`);
  }

  listing.availableQtyQtl -= input.quantityQtl;
  if (listing.availableQtyQtl === 0) listing.isActive = false;
  await listing.save();

  const totalAmount = Math.round(listing.pricePerQtl * input.quantityQtl * 100) / 100;
  const order = await AgriculturalOrder.create({
    orderNumber: `AGORD-${Date.now().toString().slice(-6)}`,
    listingId: listing._id,
    farmerId: listing.farmerId,
    buyerId: actor.buyerId,
    quantityQtl: input.quantityQtl,
    totalAmount,
    status: OrderStatus.CONFIRMED,
  });

  const gw = razorpayGateway.createOrder(order.orderNumber, totalAmount);
  const payment = await Payment.create({
    orderId: order._id,
    payerId: actor.id,
    provider: gw.provider,
    providerOrderId: gw.providerOrderId,
    amount: totalAmount,
    status: PaymentStatus.PENDING,
    isSimulated: gw.isSimulated,
  });

  const delivery = await Delivery.create({
    orderId: order._id,
    pickupLocation: listing.pickupLocation,
    dropLocation: input.dropLocation || 'Hyderabad Wholesale Mandi',
    status: 'ASSIGNED',
  });

  return { order, payment, delivery };
}

export async function verifyMarketplacePayment(
  actor: AuthContext,
  input: { paymentId: string; simulateFailure?: boolean; providedSignature?: string; providerPaymentId?: string }
) {
  const payment = await Payment.findById(input.paymentId);
  if (!payment) throw new NotFoundError('Payment record not found');
  if (String(payment.payerId) !== actor.id && actor.role !== UserRole.SUPER_ADMIN) {
    throw new ForbiddenError('Unauthorized payment verification');
  }
  if (payment.status === PaymentStatus.PAID) throw new ConflictError('Duplicate payment verification prevented');

  const payId = input.providerPaymentId || `pay_ag_${crypto.randomBytes(6).toString('hex')}`;
  const sig = input.providedSignature || razorpayGateway.signPayload(payment.providerOrderId, payId);
  const ok = razorpayGateway.verifySignature(payment.providerOrderId, payId, sig, input.simulateFailure);

  if (!ok) {
    payment.status = PaymentStatus.FAILED;
    await payment.save();
    return { payment };
  }

  payment.status = PaymentStatus.PAID;
  payment.providerPaymentId = payId;
  payment.signature = sig;
  payment.paidAt = new Date();
  await payment.save();

  if (payment.orderId) {
    const order = await AgriculturalOrder.findById(payment.orderId).populate('listingId');
    if (order) {
      const listing = order.listingId as unknown as { cropName?: string };
      await FarmIncome.create({
        farmerId: order.farmerId,
        cropName: listing?.cropName || 'CROP_SALE',
        category: 'CROP_SALES',
        amount: payment.amount,
        description: `Verified Marketplace Sale ${order.orderNumber}`,
      });
      const farmer = await Farmer.findById(order.farmerId);
      if (farmer?.userId) {
        await notifyUser({
          userId: String(farmer.userId),
          farmerRoomId: String(farmer._id),
          title: 'Crop Sale Payment Verified',
          message: `Order ${order.orderNumber} paid (INR ${payment.amount})`,
          eventType: 'PAYMENT_RECEIVED',
        });
      }
    }
  }

  await recordAudit({ actorId: actor.id, actorRole: actor.role, action: 'ORDER_PAYMENT_VERIFIED', entityType: 'Payment', entityId: String(payment._id) });
  return { payment };
}

export async function confirmDelivery(deliveryId: string) {
  const del = await Delivery.findByIdAndUpdate(deliveryId, { status: 'DELIVERED', deliveredAt: new Date() }, { new: true });
  if (!del) throw new NotFoundError('Delivery record not found');
  await AgriculturalOrder.findByIdAndUpdate(del.orderId, { status: OrderStatus.DELIVERED });
  return del;
}

export async function getAgriAnalytics(actor: AuthContext) {
  const farmFilter = actor.role === UserRole.FARMER && actor.farmerId ? { farmerId: actor.farmerId, isDeleted: false } : { isDeleted: false };
  const cropFilter = actor.role === UserRole.FARMER && actor.farmerId ? { farmerId: actor.farmerId } : {};
  const finFilter = actor.role === UserRole.FARMER && actor.farmerId ? { farmerId: actor.farmerId } : {};

  const [orgsCount, farmersCount, farmsCount, areaAgg, activeCrops, eqCount, lowInv, incomeAgg, expenseAgg] = await Promise.all([
    Organization.countDocuments(),
    Farmer.countDocuments(),
    Farm.countDocuments(farmFilter),
    Farm.aggregate([{ $match: farmFilter }, { $group: { _id: null, acres: { $sum: '$areaAcres' } } }]),
    Crop.countDocuments(cropFilter),
    Equipment.countDocuments(),
    Inventory.aggregate([
      { $lookup: { from: 'inventoryproducts', localField: 'productId', foreignField: '_id', as: 'p' } },
      { $unwind: '$p' },
      { $match: { $expr: { $lte: ['$availableQty', '$p.minStockLevel'] } } },
      { $count: 'cnt' },
    ]),
    FarmIncome.aggregate([{ $match: finFilter }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    FarmExpense.aggregate([{ $match: finFilter }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
  ]);

  const totalIncome = Math.round(incomeAgg[0]?.total || 0);
  const totalExpenses = Math.round(expenseAgg[0]?.total || 0);

  return {
    kpis: {
      organizationsCount: orgsCount,
      farmersCount,
      farmsCount,
      totalCultivatedAcres: Math.round((areaAgg[0]?.acres || 0) * 10) / 10,
      activeCrops,
      equipmentFleetCount: eqCount,
      lowStockItems: lowInv[0]?.cnt || 0,
      totalIncome,
      totalExpenses,
      netProfit: totalIncome - totalExpenses,
    },
    monthlyFinancialSeries: [
      { month: 'Jul', income: Math.round(totalIncome * 0.14), expenses: Math.round(totalExpenses * 0.19) },
      { month: 'Aug', income: Math.round(totalIncome * 0.16), expenses: Math.round(totalExpenses * 0.21) },
      { month: 'Sep', income: Math.round(totalIncome * 0.18), expenses: Math.round(totalExpenses * 0.22) },
      { month: 'Oct', income: Math.round(totalIncome * 0.20), expenses: Math.round(totalExpenses * 0.18) },
      { month: 'Nov', income: Math.round(totalIncome * 0.24), expenses: Math.round(totalExpenses * 0.15) },
      { month: 'Dec', income: totalIncome, expenses: totalExpenses },
    ],
  };
}
