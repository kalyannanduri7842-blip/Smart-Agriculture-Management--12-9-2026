export interface VpdStatus {
  vpdKpa: number;
  band: 'TOO_HUMID_FUNGAL_RISK' | 'OPTIMAL_GROWTH' | 'HIGH_TRANSPIRATION_STRESS';
}

/**
 * Calculates Vapor Pressure Deficit (kPa) using Tetens saturation pressure formula.
 */
export function evaluateGreenhouseVpd(tempCelsius: number, relativeHumidityPct: number): VpdStatus {
  if (relativeHumidityPct < 0 || relativeHumidityPct > 100) throw new Error('RH must be in [0, 100]');
  const svp = 0.61078 * Math.exp((17.27 * tempCelsius) / (tempCelsius + 237.3));
  const vpdKpa = Number((svp * (1 - relativeHumidityPct / 100)).toFixed(2));
  const band: VpdStatus['band'] =
    vpdKpa < 0.45 ? 'TOO_HUMID_FUNGAL_RISK' : vpdKpa <= 1.4 ? 'OPTIMAL_GROWTH' : 'HIGH_TRANSPIRATION_STRESS';
  return { vpdKpa, band };
}
