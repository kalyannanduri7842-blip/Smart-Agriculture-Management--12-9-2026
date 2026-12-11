export interface DroneFoliarSprayBill {
  acresSprayed: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices drone spray sorties beyond 0 included trial acres.
 */
export function calculateDroneFoliarSpray(units: number, customRate = 550): DroneFoliarSprayBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('acresSprayed and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    acresSprayed: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
