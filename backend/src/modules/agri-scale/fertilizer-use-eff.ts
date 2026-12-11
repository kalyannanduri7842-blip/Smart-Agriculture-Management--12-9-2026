export interface FertilizerUseEffKpi {
  recoveredNutrient: number;
  appliedNutrient: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures grain output recovered relative to N-fertilizer baseline.
 */
export function computeFertilizerUseEff(recoveredNutrient: number, appliedNutrient: number): FertilizerUseEffKpi {
  if (recoveredNutrient < 0 || appliedNutrient <= 0) {
    throw new Error('recoveredNutrient must be non-negative and appliedNutrient strictly positive');
  }
  const ratePct = Number(((recoveredNutrient / appliedNutrient) * 100).toFixed(2));
  return {
    recoveredNutrient,
    appliedNutrient,
    ratePct,
    meetsTarget: ratePct >= 58,
  };
}
