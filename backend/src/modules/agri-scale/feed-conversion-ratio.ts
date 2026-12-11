export interface FeedConversionRatioKpi {
  outputUnits: number;
  targetBenchmark: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures livestock output realization relative to optimal diet.
 */
export function computeFeedConversionRatio(outputUnits: number, targetBenchmark: number): FeedConversionRatioKpi {
  if (outputUnits < 0 || targetBenchmark <= 0) {
    throw new Error('outputUnits must be non-negative and targetBenchmark strictly positive');
  }
  const ratePct = Number(((outputUnits / targetBenchmark) * 100).toFixed(2));
  return {
    outputUnits,
    targetBenchmark,
    ratePct,
    meetsTarget: ratePct >= 90,
  };
}
