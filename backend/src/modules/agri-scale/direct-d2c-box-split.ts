export interface DirectD2cBoxSplitSplit {
  growerHarvestShareInr: number;
  packhouseCostInr: number;
  lastMileDeliveryInr: number;
}

/**
 * Allocates D2C fresh box revenue across grower payment, packing, and delivery.
 */
export function allocateDirectD2cBoxSplit(grossAmount: number): DirectD2cBoxSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const growerHarvestShareInr = Number((grossAmount * (64 / 100)).toFixed(2));
  const packhouseCostInr = Number((grossAmount * (14 / 100)).toFixed(2));
  const lastMileDeliveryInr = Number(Math.max(0, grossAmount - growerHarvestShareInr - packhouseCostInr).toFixed(2));
  return { growerHarvestShareInr, packhouseCostInr, lastMileDeliveryInr };
}
