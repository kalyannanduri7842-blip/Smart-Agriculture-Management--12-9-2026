export interface PoultryIntegrationSplit {
  chickFeedInputInr: number;
  growerRearingFeeInr: number;
  vaccineBiosecurityInr: number;
}

/**
 * Allocates poultry batch settlement across integrator feed, farmer fee, and vet.
 */
export function allocatePoultryIntegration(grossAmount: number): PoultryIntegrationSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const chickFeedInputInr = Number((grossAmount * (72 / 100)).toFixed(2));
  const growerRearingFeeInr = Number((grossAmount * (18 / 100)).toFixed(2));
  const vaccineBiosecurityInr = Number(Math.max(0, grossAmount - chickFeedInputInr - growerRearingFeeInr).toFixed(2));
  return { chickFeedInputInr, growerRearingFeeInr, vaccineBiosecurityInr };
}
