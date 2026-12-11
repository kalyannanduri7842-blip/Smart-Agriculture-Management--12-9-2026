export interface PmfbyPremiumSplitSplit {
  farmerPremiumCapInr: number;
  stateSubsidyInr: number;
  centralSubsidyInr: number;
}

/**
 * Splits actuarial crop insurance premium across farmer, state, and union.
 */
export function allocatePmfbyPremiumSplit(grossAmount: number): PmfbyPremiumSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const farmerPremiumCapInr = Number((grossAmount * (15 / 100)).toFixed(2));
  const stateSubsidyInr = Number((grossAmount * (42.5 / 100)).toFixed(2));
  const centralSubsidyInr = Number(Math.max(0, grossAmount - farmerPremiumCapInr - stateSubsidyInr).toFixed(2));
  return { farmerPremiumCapInr, stateSubsidyInr, centralSubsidyInr };
}
