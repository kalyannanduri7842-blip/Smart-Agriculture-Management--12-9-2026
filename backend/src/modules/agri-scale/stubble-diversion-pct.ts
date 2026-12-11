export interface StubbleDiversionPctKpi {
  divertedAcres: number;
  harvestedAcres: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures harvested acreage managed without paddy stubble burning.
 */
export function computeStubbleDiversionPct(divertedAcres: number, harvestedAcres: number): StubbleDiversionPctKpi {
  if (divertedAcres < 0 || harvestedAcres <= 0) {
    throw new Error('divertedAcres must be non-negative and harvestedAcres strictly positive');
  }
  const ratePct = Number(((divertedAcres / harvestedAcres) * 100).toFixed(2));
  return {
    divertedAcres,
    harvestedAcres,
    ratePct,
    meetsTarget: ratePct >= 92,
  };
}
