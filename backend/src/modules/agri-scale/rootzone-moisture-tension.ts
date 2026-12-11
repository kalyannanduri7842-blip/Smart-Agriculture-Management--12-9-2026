export interface RootzoneMoistureTensionStatus {
  tensionKpa: number;
  unit: 'kPa';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Monitors rootzone centibar suction tension triggering drip start.
 */
export function evaluateRootzoneMoistureTension(value: number): RootzoneMoistureTensionStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('tensionKpa must be a non-negative finite number');
  }
  if (value >= 70) {
    return { tensionKpa: value, unit: 'kPa', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 45) {
    return { tensionKpa: value, unit: 'kPa', severity: 'WARNING', actionRequired: false };
  }
  return { tensionKpa: value, unit: 'kPa', severity: 'NORMAL', actionRequired: false };
}
