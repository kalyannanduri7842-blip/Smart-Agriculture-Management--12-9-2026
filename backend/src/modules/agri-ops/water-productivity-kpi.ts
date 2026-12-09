/**
 * Calculates Crop Water Productivity in kg harvest output per cubic meter of total water applied.
 */
export function computeWaterProductivity(
  harvestOutputKg: number,
  irrigationVolumeM3: number,
  effectiveRainM3: number
): number {
  const totalWaterM3 = irrigationVolumeM3 + effectiveRainM3;
  if (harvestOutputKg < 0 || totalWaterM3 <= 0) throw new Error('Invalid harvest or water volume');
  return Number((harvestOutputKg / totalWaterM3).toFixed(3));
}
