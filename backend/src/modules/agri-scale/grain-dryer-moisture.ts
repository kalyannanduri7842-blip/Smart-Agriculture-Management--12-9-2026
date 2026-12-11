export interface GrainDryerMoistureBill {
  pctPointsAbove14: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates mechanical drying fee per % point above 14% moisture.
 */
export function calculateGrainDryerMoisture(units: number, customRate = 140): GrainDryerMoistureBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('pctPointsAbove14 and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    pctPointsAbove14: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
