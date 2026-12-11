export interface ENamAssayingFeeBill {
  lotsAssayed: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates quality assaying fees beyond 2 free cooperative lots.
 */
export function calculateENamAssayingFee(units: number, customRate = 120): ENamAssayingFeeBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('lotsAssayed and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    lotsAssayed: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
