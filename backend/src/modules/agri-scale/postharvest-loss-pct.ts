export interface PostharvestLossPctKpi {
  spoilageKg: number;
  harvestedKg: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks horticultural cull and shrinkage below 4.5% target.
 */
export function computePostharvestLossPct(spoilageKg: number, harvestedKg: number): PostharvestLossPctKpi {
  if (spoilageKg < 0 || harvestedKg <= 0) {
    throw new Error('spoilageKg must be non-negative and harvestedKg strictly positive');
  }
  const ratePct = Number(((spoilageKg / harvestedKg) * 100).toFixed(2));
  return {
    spoilageKg,
    harvestedKg,
    ratePct,
    meetsTarget: ratePct <= 4.5,
  };
}
