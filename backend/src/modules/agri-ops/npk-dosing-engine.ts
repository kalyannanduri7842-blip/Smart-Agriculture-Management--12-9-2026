export interface FertilizerRecommendation {
  deficitNitrogenKg: number;
  deficitPhosphorusKg: number;
  deficitPotassiumKg: number;
  ureaKgPerHa: number;
  limeRequired: boolean;
}

/**
 * Recommends supplemental NPK per hectare and flags acidic soils (pH < 5.5) needing agricultural lime.
 */
export function recommendSoilNutrientDose(
  targetNpkKg: [number, number, number],
  soilAvailableNpkKg: [number, number, number],
  soilPh: number
): FertilizerRecommendation {
  if (soilPh <= 0 || soilPh > 14) throw new Error('soilPh must be within (0, 14]');
  const deficitNitrogenKg = Math.max(0, targetNpkKg[0] - soilAvailableNpkKg[0]);
  const deficitPhosphorusKg = Math.max(0, targetNpkKg[1] - soilAvailableNpkKg[1]);
  const deficitPotassiumKg = Math.max(0, targetNpkKg[2] - soilAvailableNpkKg[2]);
  const ureaKgPerHa = Number((deficitNitrogenKg / 0.46).toFixed(1));
  return {
    deficitNitrogenKg,
    deficitPhosphorusKg,
    deficitPotassiumKg,
    ureaKgPerHa,
    limeRequired: soilPh < 5.5,
  };
}
