export interface DripSchedulePlan {
  irrigate: boolean;
  netDeficitMm: number;
  runtimeMinutes: number;
}

/**
 * Computes drip runtime minutes from soil moisture deficit, forecast effective rainfall, and emitter flow mm/hr.
 */
export function computeDripRuntime(
  fieldCapacityMm: number,
  currentMoistureMm: number,
  effectiveRainMm: number,
  emitterRateMmPerHr: number
): DripSchedulePlan {
  if (fieldCapacityMm <= 0 || currentMoistureMm < 0 || emitterRateMmPerHr <= 0) {
    throw new Error('Invalid soil moisture or emitter rate parameters');
  }
  const netDeficitMm = Number(Math.max(0, fieldCapacityMm - currentMoistureMm - effectiveRainMm).toFixed(1));
  if (netDeficitMm < 5) {
    return { irrigate: false, netDeficitMm, runtimeMinutes: 0 };
  }
  const runtimeMinutes = Math.ceil((netDeficitMm / emitterRateMmPerHr) * 60);
  return { irrigate: true, netDeficitMm, runtimeMinutes };
}
