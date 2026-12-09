import crypto from 'crypto';
import { env } from '../config/env';

export const razorpayGateway = {
  isSimulated: !env.razorpayKeyId,
  providerName: env.razorpayKeyId ? 'RAZORPAY_TEST_MODE' : 'AGRICORE_PAYMENT_SIMULATOR',

  createOrder(orderRef: string, amountInr: number) {
    return {
      provider: this.providerName,
      providerOrderId: `order_ag_${crypto.randomBytes(6).toString('hex')}`,
      receipt: orderRef,
      amountInr,
      isSimulated: this.isSimulated,
    };
  },

  signPayload(orderId: string, paymentId: string): string {
    return crypto.createHmac('sha256', env.razorpayKeySecret).update(`${orderId}|${paymentId}`).digest('hex');
  },

  verifySignature(orderId: string, paymentId: string, providedSignature: string, simulateFailure = false): boolean {
    if (simulateFailure) return false;
    const expected = this.signPayload(orderId, paymentId);
    try {
      return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(providedSignature));
    } catch {
      return false;
    }
  },
};
