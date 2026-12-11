export interface ShrimpUnionizedNh3Status {
  ammoniaPpm: number;
  unit: 'PPM';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects toxic ammonia spikes requiring immediate water exchange.
 */
export function evaluateShrimpUnionizedNh3(value: number): ShrimpUnionizedNh3Status {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('ammoniaPpm must be a non-negative finite number');
  }
  if (value >= 0.15) {
    return { ammoniaPpm: value, unit: 'PPM', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 0.08) {
    return { ammoniaPpm: value, unit: 'PPM', severity: 'WARNING', actionRequired: false };
  }
  return { ammoniaPpm: value, unit: 'PPM', severity: 'NORMAL', actionRequired: false };
}
