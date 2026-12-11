export interface PollenHeatBlastStatus {
  dayPeakC: number;
  unit: 'C';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Alerts growers when anthesis temperatures impair grain set.
 */
export function evaluatePollenHeatBlast(value: number): PollenHeatBlastStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('dayPeakC must be a non-negative finite number');
  }
  if (value >= 40) {
    return { dayPeakC: value, unit: 'C', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 36) {
    return { dayPeakC: value, unit: 'C', severity: 'WARNING', actionRequired: false };
  }
  return { dayPeakC: value, unit: 'C', severity: 'NORMAL', actionRequired: false };
}
