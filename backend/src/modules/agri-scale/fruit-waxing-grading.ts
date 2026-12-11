export interface FruitWaxingGradingBill {
  excessKg: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills automated packhouse sorting past 500 kg lot minimum.
 */
export function calculateFruitWaxingGrading(units: number, customRate = 3.5): FruitWaxingGradingBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('excessKg and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 500).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    excessKg: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
