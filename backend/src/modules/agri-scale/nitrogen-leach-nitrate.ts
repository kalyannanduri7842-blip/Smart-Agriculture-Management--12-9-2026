export interface NitrogenLeachNitrateStatus {
  nitratePpm: number;
  unit: 'PPM';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects fertilizer over-application washing past active rootzones.
 */
export function evaluateNitrogenLeachNitrate(value: number): NitrogenLeachNitrateStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('nitratePpm must be a non-negative finite number');
  }
  if (value >= 80) {
    return { nitratePpm: value, unit: 'PPM', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 45) {
    return { nitratePpm: value, unit: 'PPM', severity: 'WARNING', actionRequired: false };
  }
  return { nitratePpm: value, unit: 'PPM', severity: 'NORMAL', actionRequired: false };
}
