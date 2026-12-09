/**
 * Estimates crop insurance claim payout from block CCE actual yield vs notified threshold yield.
 */
export function computeCropIndemnityClaim(
  sumInsuredInr: number,
  thresholdYieldKgPerHa: number,
  actualCceYieldKgPerHa: number
): number {
  if (sumInsuredInr <= 0 || thresholdYieldKgPerHa <= 0 || actualCceYieldKgPerHa < 0) {
    throw new Error('Invalid crop insurance inputs');
  }
  const shortfall = Math.max(0, thresholdYieldKgPerHa - actualCceYieldKgPerHa);
  return Number(((shortfall / thresholdYieldKgPerHa) * sumInsuredInr).toFixed(2));
}
