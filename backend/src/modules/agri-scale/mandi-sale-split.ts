export interface MandiSaleSplitSplit {
  farmerNetProceedsInr: number;
  fpoHandlingFeeInr: number;
  coldChainFreightInr: number;
}

/**
 * Splits produce auction proceeds into farmer payout, FPO fee, and freight.
 */
export function allocateMandiSaleSplit(grossAmount: number): MandiSaleSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const farmerNetProceedsInr = Number((grossAmount * (88 / 100)).toFixed(2));
  const fpoHandlingFeeInr = Number((grossAmount * (5 / 100)).toFixed(2));
  const coldChainFreightInr = Number(Math.max(0, grossAmount - farmerNetProceedsInr - fpoHandlingFeeInr).toFixed(2));
  return { farmerNetProceedsInr, fpoHandlingFeeInr, coldChainFreightInr };
}
