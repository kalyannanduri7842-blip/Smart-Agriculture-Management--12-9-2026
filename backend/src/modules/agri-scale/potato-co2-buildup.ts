export interface PotatoCo2BuildupStatus {
  storeCo2Ppm: number;
  unit: 'PPM';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags excessive tuber CO2 levels darkening fry color quality.
 */
export function evaluatePotatoCo2Buildup(value: number): PotatoCo2BuildupStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('storeCo2Ppm must be a non-negative finite number');
  }
  if (value >= 4000) {
    return { storeCo2Ppm: value, unit: 'PPM', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 2500) {
    return { storeCo2Ppm: value, unit: 'PPM', severity: 'WARNING', actionRequired: false };
  }
  return { storeCo2Ppm: value, unit: 'PPM', severity: 'NORMAL', actionRequired: false };
}
