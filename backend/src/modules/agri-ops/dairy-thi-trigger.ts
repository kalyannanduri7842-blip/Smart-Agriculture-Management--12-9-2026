/**
 * Computes dairy livestock Temperature-Humidity Index (THI) and barn mister cooling action.
 */
export function evaluateLivestockThi(tempC: number, relativeHumidityPct: number): { thi: number; activateCooling: boolean; stressBand: 'COMFORT' | 'MILD_STRESS' | 'SEVERE_STRESS' } {
  const thi = Number((0.8 * tempC + (relativeHumidityPct / 100) * (tempC - 14.4) + 46.4).toFixed(1));
  const stressBand = thi >= 79 ? 'SEVERE_STRESS' : thi >= 72 ? 'MILD_STRESS' : 'COMFORT';
  return { thi, activateCooling: thi >= 72, stressBand };
}
