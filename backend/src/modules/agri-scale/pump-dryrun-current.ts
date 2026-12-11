export interface PumpDryrunCurrentStatus {
  ampDropPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Cuts contactor power cleanly when suction water level runs dry.
 */
export function evaluatePumpDryrunCurrent(value: number): PumpDryrunCurrentStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('ampDropPct must be a non-negative finite number');
  }
  if (value >= 35) {
    return { ampDropPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 20) {
    return { ampDropPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { ampDropPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
