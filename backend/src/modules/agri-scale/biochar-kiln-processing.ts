export interface BiocharKilnProcessingBill {
  stubbleTons: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills mobile biochar processing per ton beyond 1 free demo ton.
 */
export function calculateBiocharKilnProcessing(units: number, customRate = 850): BiocharKilnProcessingBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('stubbleTons and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    stubbleTons: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
