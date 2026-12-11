export interface ParLightDliStatus {
  parUmol: number;
  unit: 'umol/m2s';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags excessive canopy solar irradiance risking leaf sunscald.
 */
export function evaluateParLightDli(value: number): ParLightDliStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('parUmol must be a non-negative finite number');
  }
  if (value >= 1450) {
    return { parUmol: value, unit: 'umol/m2s', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 1100) {
    return { parUmol: value, unit: 'umol/m2s', severity: 'WARNING', actionRequired: false };
  }
  return { parUmol: value, unit: 'umol/m2s', severity: 'NORMAL', actionRequired: false };
}
