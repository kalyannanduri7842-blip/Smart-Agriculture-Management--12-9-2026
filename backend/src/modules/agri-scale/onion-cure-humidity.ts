export interface OnionCureHumidityStatus {
  rhPct: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Alerts warehouse fans when ambient RH drives neck-rot decay.
 */
export function evaluateOnionCureHumidity(value: number): OnionCureHumidityStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('rhPct must be a non-negative finite number');
  }
  if (value >= 82) {
    return { rhPct: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 72) {
    return { rhPct: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { rhPct: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
