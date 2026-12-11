export interface HermeticGrainBagsBill {
  bags: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices triple-layer hermetic sacks beyond 5 co-op starter bags.
 */
export function calculateHermeticGrainBags(units: number, customRate = 165): HermeticGrainBagsBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('bags and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 5).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    bags: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
