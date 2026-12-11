export interface CarbonCreditPayoutSplit {
  farmerStewardshipInr: number;
  mrvAuditFeeInr: number;
  fpoAggregationInr: number;
}

/**
 * Splits verified agricultural carbon credit proceeds cleanly.
 */
export function allocateCarbonCreditPayout(grossAmount: number): CarbonCreditPayoutSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const farmerStewardshipInr = Number((grossAmount * (70 / 100)).toFixed(2));
  const mrvAuditFeeInr = Number((grossAmount * (15 / 100)).toFixed(2));
  const fpoAggregationInr = Number(Math.max(0, grossAmount - farmerStewardshipInr - mrvAuditFeeInr).toFixed(2));
  return { farmerStewardshipInr, mrvAuditFeeInr, fpoAggregationInr };
}
