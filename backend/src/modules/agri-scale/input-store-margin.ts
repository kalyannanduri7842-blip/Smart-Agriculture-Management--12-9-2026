export interface InputStoreMarginSplit {
  supplierCostInr: number;
  storeOpsInr: number;
  memberPatronageInr: number;
}

/**
 * Allocates co-op input store sales across distributor cost, ops, and dividend.
 */
export function allocateInputStoreMargin(grossAmount: number): InputStoreMarginSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const supplierCostInr = Number((grossAmount * (84 / 100)).toFixed(2));
  const storeOpsInr = Number((grossAmount * (9 / 100)).toFixed(2));
  const memberPatronageInr = Number(Math.max(0, grossAmount - supplierCostInr - storeOpsInr).toFixed(2));
  return { supplierCostInr, storeOpsInr, memberPatronageInr };
}
