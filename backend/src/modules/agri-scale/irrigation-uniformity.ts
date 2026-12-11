export interface IrrigationUniformityKpi {
  lowQuarterFlow: number;
  avgEmitterFlow: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures lowest-quarter emitter discharge vs plot average flow.
 */
export function computeIrrigationUniformity(lowQuarterFlow: number, avgEmitterFlow: number): IrrigationUniformityKpi {
  if (lowQuarterFlow < 0 || avgEmitterFlow <= 0) {
    throw new Error('lowQuarterFlow must be non-negative and avgEmitterFlow strictly positive');
  }
  const ratePct = Number(((lowQuarterFlow / avgEmitterFlow) * 100).toFixed(2));
  return {
    lowQuarterFlow,
    avgEmitterFlow,
    ratePct,
    meetsTarget: ratePct >= 90,
  };
}
