export interface ReeferFarmPickupBill {
  distanceKm: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills reefer truck dispatch km beyond 25 km collection center radius.
 */
export function calculateReeferFarmPickup(units: number, customRate = 38): ReeferFarmPickupBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('distanceKm and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 25).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 5 / 100)).toFixed(2));
  const cappedTotal = Math.min(12000, grossCharge);
  return {
    distanceKm: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
