export interface ColdRoomCrateRentBill {
  crateDays: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills cold-room crate storage days past 3 free pre-cool grace days.
 */
export function calculateColdRoomCrateRent(units: number, customRate = 18): ColdRoomCrateRentBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('crateDays and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 3).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    crateDays: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
