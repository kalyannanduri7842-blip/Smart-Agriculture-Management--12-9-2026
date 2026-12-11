export interface WheatWeevilHotspotStatus {
  binDeltaC: number;
  unit: 'C';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Flags localized metabolic grain-bin temperature spikes.
 */
export function evaluateWheatWeevilHotspot(value: number): WheatWeevilHotspotStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('binDeltaC must be a non-negative finite number');
  }
  if (value >= 8) {
    return { binDeltaC: value, unit: 'C', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 4) {
    return { binDeltaC: value, unit: 'C', severity: 'WARNING', actionRequired: false };
  }
  return { binDeltaC: value, unit: 'C', severity: 'NORMAL', actionRequired: false };
}
