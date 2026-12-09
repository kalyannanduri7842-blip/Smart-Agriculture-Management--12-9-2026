/**
 * Estimates field-heat pull-down cooling energy in kWh for fresh produce intake batches.
 */
export function estimatePreCoolingKwh(
  produceMassKg: number,
  fieldTempC: number,
  targetSetpointC: number,
  cop = 2.8
): number {
  if (produceMassKg <= 0 || fieldTempC <= targetSetpointC || cop <= 0) {
    throw new Error('Invalid cold-room pull-down inputs');
  }
  const specificHeatKjPerKgC = 3.75;
  const thermalKj = produceMassKg * specificHeatKjPerKgC * (fieldTempC - targetSetpointC);
  const thermalKwh = thermalKj / 3600;
  return Number((thermalKwh / cop).toFixed(2));
}
