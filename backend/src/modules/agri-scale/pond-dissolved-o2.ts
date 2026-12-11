export interface PondDissolvedO2Status {
  doMgPerL: number;
  unit: 'mg/L';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Activates emergency pond aerators when dissolved oxygen drops.
 */
export function evaluatePondDissolvedO2(value: number): PondDissolvedO2Status {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('doMgPerL must be a non-negative finite number');
  }
  if (value <= 3.2) {
    return { doMgPerL: value, unit: 'mg/L', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 4.5) {
    return { doMgPerL: value, unit: 'mg/L', severity: 'WARNING', actionRequired: false };
  }
  return { doMgPerL: value, unit: 'mg/L', severity: 'NORMAL', actionRequired: false };
}
