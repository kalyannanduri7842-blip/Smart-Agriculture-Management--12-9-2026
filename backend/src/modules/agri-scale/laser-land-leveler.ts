export interface LaserLandLevelerBill {
  hours: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates precision land-leveling equipment charges past 2 setup hours.
 */
export function calculateLaserLandLeveler(units: number, customRate = 1100): LaserLandLevelerBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('hours and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = Math.min(18000, grossCharge);
  return {
    hours: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
