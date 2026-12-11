export interface SprayerBoomPressureStatus {
  psiDeviation: number;
  unit: 'PSI';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects clogged filters or split hose pressure loss on booms.
 */
export function evaluateSprayerBoomPressure(value: number): SprayerBoomPressureStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('psiDeviation must be a non-negative finite number');
  }
  if (value >= 16) {
    return { psiDeviation: value, unit: 'PSI', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 8) {
    return { psiDeviation: value, unit: 'PSI', severity: 'WARNING', actionRequired: false };
  }
  return { psiDeviation: value, unit: 'PSI', severity: 'NORMAL', actionRequired: false };
}
