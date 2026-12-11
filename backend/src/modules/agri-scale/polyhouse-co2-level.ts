export interface PolyhouseCo2LevelStatus {
  co2Ppm: number;
  unit: 'PPM';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Monitors closed polyhouse CO2 concentration during peak sunlight.
 */
export function evaluatePolyhouseCo2Level(value: number): PolyhouseCo2LevelStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('co2Ppm must be a non-negative finite number');
  }
  if (value <= 260) {
    return { co2Ppm: value, unit: 'PPM', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 340) {
    return { co2Ppm: value, unit: 'PPM', severity: 'WARNING', actionRequired: false };
  }
  return { co2Ppm: value, unit: 'PPM', severity: 'NORMAL', actionRequired: false };
}
