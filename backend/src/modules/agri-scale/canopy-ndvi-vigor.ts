export interface CanopyNdviVigorStatus {
  ndviX100: number;
  unit: 'idx';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags stressed field zones falling behind healthy canopy vigor.
 */
export function evaluateCanopyNdviVigor(value: number): CanopyNdviVigorStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('ndviX100 must be a non-negative finite number');
  }
  if (value <= 38) {
    return { ndviX100: value, unit: 'idx', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 55) {
    return { ndviX100: value, unit: 'idx', severity: 'WARNING', actionRequired: false };
  }
  return { ndviX100: value, unit: 'idx', severity: 'NORMAL', actionRequired: false };
}
