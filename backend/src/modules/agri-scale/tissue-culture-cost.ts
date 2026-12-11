export interface TissueCultureCostSplit {
  tissueLabCostInr: number;
  hardeningShadeInr: number;
  crateLogisticsInr: number;
}

/**
 * Splits plantlet unit revenue across clean-room lab, polyhouse, and transport.
 */
export function allocateTissueCultureCost(grossAmount: number): TissueCultureCostSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const tissueLabCostInr = Number((grossAmount * (45 / 100)).toFixed(2));
  const hardeningShadeInr = Number((grossAmount * (35 / 100)).toFixed(2));
  const crateLogisticsInr = Number(Math.max(0, grossAmount - tissueLabCostInr - hardeningShadeInr).toFixed(2));
  return { tissueLabCostInr, hardeningShadeInr, crateLogisticsInr };
}
