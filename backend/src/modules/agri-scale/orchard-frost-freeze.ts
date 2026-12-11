export interface OrchardFrostFreezeStatus {
  canopyTempC: number;
  unit: 'C';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Triggers smudge pots/sprinklers when canopy nears freezing point.
 */
export function evaluateOrchardFrostFreeze(value: number): OrchardFrostFreezeStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('canopyTempC must be a non-negative finite number');
  }
  if (value <= 0.5) {
    return { canopyTempC: value, unit: 'C', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 2.5) {
    return { canopyTempC: value, unit: 'C', severity: 'WARNING', actionRequired: false };
  }
  return { canopyTempC: value, unit: 'C', severity: 'NORMAL', actionRequired: false };
}
