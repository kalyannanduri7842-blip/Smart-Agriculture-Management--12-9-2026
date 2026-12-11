export interface GraftedSaplingTraysBill {
  trays: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices grafted vegetable seedlings past 2 complimentary trays.
 */
export function calculateGraftedSaplingTrays(units: number, customRate = 280): GraftedSaplingTraysBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('trays and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 0 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    trays: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
