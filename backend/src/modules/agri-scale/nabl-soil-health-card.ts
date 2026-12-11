export interface NablSoilHealthCardBill {
  samples: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices soil testing kits beyond 1 annual subsidized farmer sample.
 */
export function calculateNablSoilHealthCard(units: number, customRate = 350): NablSoilHealthCardBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('samples and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    samples: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
