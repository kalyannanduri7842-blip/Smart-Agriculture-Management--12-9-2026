/**
 * Computes fertigation dosing directive for recirculating hydroponic or polyhouse reservoirs.
 */
export function balanceHydroponicSolution(
  measuredEcMsCm: number,
  targetEcMsCm: number,
  measuredPh: number
): { ecAction: 'ADD_NUTRIENT_AB' | 'DILUTE_RO_WATER' | 'HOLD'; phAction: 'DOSE_PH_DOWN' | 'DOSE_PH_UP' | 'HOLD' } {
  const ecDiff = measuredEcMsCm - targetEcMsCm;
  const ecAction = ecDiff < -0.2 ? 'ADD_NUTRIENT_AB' : ecDiff > 0.25 ? 'DILUTE_RO_WATER' : 'HOLD';
  const phAction = measuredPh > 6.3 ? 'DOSE_PH_DOWN' : measuredPh < 5.5 ? 'DOSE_PH_UP' : 'HOLD';
  return { ecAction, phAction };
}
