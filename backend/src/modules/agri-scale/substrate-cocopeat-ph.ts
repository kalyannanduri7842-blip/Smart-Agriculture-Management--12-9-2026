export interface SubstrateCocopeatPhStatus {
  runoffPh: number;
  unit: 'pH';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags nutrient lockout when cocopeat leachate pH drifts alkaline.
 */
export function evaluateSubstrateCocopeatPh(value: number): SubstrateCocopeatPhStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('runoffPh must be a non-negative finite number');
  }
  if (value >= 7.2) {
    return { runoffPh: value, unit: 'pH', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 6.5) {
    return { runoffPh: value, unit: 'pH', severity: 'WARNING', actionRequired: false };
  }
  return { runoffPh: value, unit: 'pH', severity: 'NORMAL', actionRequired: false };
}
