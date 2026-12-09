/**
 * Estimates verified CO2e credits (metric tons) sequestered from no-till and cover-cropping regimes.
 */
export function estimateSoilCarbonCredits(hectares: number, noTillAdopted: boolean, coverCropAdopted: boolean): number {
  if (hectares <= 0) throw new Error('hectares must be positive');
  const ratePerHa = (noTillAdopted ? 0.85 : 0) + (coverCropAdopted ? 0.55 : 0);
  return Number((hectares * ratePerHa).toFixed(2));
}
