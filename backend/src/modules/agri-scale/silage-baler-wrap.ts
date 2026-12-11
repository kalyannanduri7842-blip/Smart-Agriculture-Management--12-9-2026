export interface SilageBalerWrapBill {
  bales: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills high-density silage bales past 0 covered demo bales.
 */
export function calculateSilageBalerWrap(units: number, customRate = 420): SilageBalerWrapBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('bales and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    bales: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
