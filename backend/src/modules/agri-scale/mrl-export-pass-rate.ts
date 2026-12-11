export interface MrlExportPassRateKpi {
  cleanBatches: number;
  testedBatches: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures fresh produce consignments clearing EU/US MRL limits.
 */
export function computeMrlExportPassRate(cleanBatches: number, testedBatches: number): MrlExportPassRateKpi {
  if (cleanBatches < 0 || testedBatches <= 0) {
    throw new Error('cleanBatches must be non-negative and testedBatches strictly positive');
  }
  const ratePct = Number(((cleanBatches / testedBatches) * 100).toFixed(2));
  return {
    cleanBatches,
    testedBatches,
    ratePct,
    meetsTarget: ratePct >= 98,
  };
}
