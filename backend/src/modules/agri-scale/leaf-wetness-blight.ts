export interface LeafWetnessBlightStatus {
  wetHours: number;
  unit: 'hrs';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Tracks prolonged dew hours driving late blight and downy mildew.
 */
export function evaluateLeafWetnessBlight(value: number): LeafWetnessBlightStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('wetHours must be a non-negative finite number');
  }
  if (value >= 16) {
    return { wetHours: value, unit: 'hrs', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 10) {
    return { wetHours: value, unit: 'hrs', severity: 'WARNING', actionRequired: false };
  }
  return { wetHours: value, unit: 'hrs', severity: 'NORMAL', actionRequired: false };
}
