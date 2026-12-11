export interface PoultryAmmoniaNh3Status {
  nh3Ppm: number;
  unit: 'PPM';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Monitors poultry litter ammonia PPM to trigger exhaust fans.
 */
export function evaluatePoultryAmmoniaNh3(value: number): PoultryAmmoniaNh3Status {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('nh3Ppm must be a non-negative finite number');
  }
  if (value >= 25) {
    return { nh3Ppm: value, unit: 'PPM', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 15) {
    return { nh3Ppm: value, unit: 'PPM', severity: 'WARNING', actionRequired: false };
  }
  return { nh3Ppm: value, unit: 'PPM', severity: 'NORMAL', actionRequired: false };
}
