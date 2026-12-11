export interface WarehouseReceiptLoanBill {
  pledgeLots: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills digital commodity pledge origination fee past 0 free lots.
 */
export function calculateWarehouseReceiptLoan(units: number, customRate = 450): WarehouseReceiptLoanBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('pledgeLots and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    pledgeLots: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
