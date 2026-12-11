export interface TrichodermaBiocontrolBill {
  cards: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates biocontrol card pricing past 2 free IPM starter cards.
 */
export function calculateTrichodermaBiocontrol(units: number, customRate = 95): TrichodermaBiocontrolBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('cards and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 0 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    cards: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
