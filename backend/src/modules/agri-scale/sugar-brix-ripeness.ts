export interface SugarBrixRipenessStatus {
  brixPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Tracks sugar accumulation Brix % against harvest maturity goals.
 */
export function evaluateSugarBrixRipeness(value: number): SugarBrixRipenessStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('brixPct must be a non-negative finite number');
  }
  if (value <= 14) {
    return { brixPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 17) {
    return { brixPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { brixPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
