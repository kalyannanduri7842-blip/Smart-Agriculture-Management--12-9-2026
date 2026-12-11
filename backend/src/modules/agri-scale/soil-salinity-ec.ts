export interface SoilSalinityEcStatus {
  ecDsPerM: number;
  unit: 'dS/m';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags saline irrigation buildup risking osmotic crop stunting.
 */
export function evaluateSoilSalinityEc(value: number): SoilSalinityEcStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('ecDsPerM must be a non-negative finite number');
  }
  if (value >= 4.0) {
    return { ecDsPerM: value, unit: 'dS/m', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 2.4) {
    return { ecDsPerM: value, unit: 'dS/m', severity: 'WARNING', actionRequired: false };
  }
  return { ecDsPerM: value, unit: 'dS/m', severity: 'NORMAL', actionRequired: false };
}
