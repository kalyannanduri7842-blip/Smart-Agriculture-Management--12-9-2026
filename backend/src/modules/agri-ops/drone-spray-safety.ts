export interface WeatherSprayCheck {
  safeToFlyAndSpray: boolean;
  reasons: string[];
}

/**
 * Validates wind drift ceiling (15 km/h) and wet-bulb Delta-T (2..8C) for precision drone spraying.
 */
export function checkDroneSprayWindow(windKmh: number, deltaTCelsius: number, rainActive: boolean): WeatherSprayCheck {
  const reasons: string[] = [];
  if (rainActive) reasons.push('ACTIVE_PRECIPITATION');
  if (windKmh > 15) reasons.push('HIGH_DRIFT_WIND');
  if (deltaTCelsius > 8 || deltaTCelsius < 2) reasons.push('DELTA_T_EVAPORATION_UNSAFE');
  return { safeToFlyAndSpray: reasons.length === 0, reasons };
}
