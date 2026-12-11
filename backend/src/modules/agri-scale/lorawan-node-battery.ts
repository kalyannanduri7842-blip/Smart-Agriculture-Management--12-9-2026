export interface LorawanNodeBatteryStatus {
  nodeVolts: number;
  unit: 'V';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags weak sensor field batteries prior to seasonal dropout.
 */
export function evaluateLorawanNodeBattery(value: number): LorawanNodeBatteryStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('nodeVolts must be a non-negative finite number');
  }
  if (value <= 3.05) {
    return { nodeVolts: value, unit: 'V', severity: 'CRITICAL', actionRequired: true };
  }
  if (value <= 3.3) {
    return { nodeVolts: value, unit: 'V', severity: 'WARNING', actionRequired: false };
  }
  return { nodeVolts: value, unit: 'V', severity: 'NORMAL', actionRequired: false };
}
