export interface CanalWaterCessBill {
  cubicMeters: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates volumetric irrigation tariffs past 500 m3 seasonal cap.
 */
export function calculateCanalWaterCess(units: number, customRate = 1.5): CanalWaterCessBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('cubicMeters and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 500).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 0 / 100)).toFixed(2));
  const cappedTotal = Math.min(5000, grossCharge);
  return {
    cubicMeters: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
