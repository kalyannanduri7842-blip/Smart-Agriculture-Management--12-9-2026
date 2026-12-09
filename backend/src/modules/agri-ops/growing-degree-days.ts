/**
 * Computes daily Growing Degree Days using 30C ceiling cap and base crop threshold temperature.
 */
export function calculateDailyGdd(tMaxC: number, tMinC: number, tBaseC = 10, tUpperCapC = 30): number {
  if (tMinC > tMaxC) throw new Error('tMinC cannot exceed tMaxC');
  const effectiveMax = Math.min(tMaxC, tUpperCapC);
  const effectiveMin = Math.max(tMinC, tBaseC);
  const avg = (effectiveMax + effectiveMin) / 2;
  return Number(Math.max(0, avg - tBaseC).toFixed(2));
}
