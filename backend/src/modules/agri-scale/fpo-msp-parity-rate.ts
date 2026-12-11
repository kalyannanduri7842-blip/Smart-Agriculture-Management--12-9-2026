export interface FpoMspParityRateKpi {
  aboveMspLots: number;
  soldLots: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks farm lots sold at or above government MSP price.
 */
export function computeFpoMspParityRate(aboveMspLots: number, soldLots: number): FpoMspParityRateKpi {
  if (aboveMspLots < 0 || soldLots <= 0) {
    throw new Error('aboveMspLots must be non-negative and soldLots strictly positive');
  }
  const ratePct = Number(((aboveMspLots / soldLots) * 100).toFixed(2));
  return {
    aboveMspLots,
    soldLots,
    ratePct,
    meetsTarget: ratePct >= 85,
  };
}
