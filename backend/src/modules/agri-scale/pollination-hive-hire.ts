export interface PollinationHiveHireBill {
  hivesPlaced: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills seasonal pollination hive placement past 1 free border hive.
 */
export function calculatePollinationHiveHire(units: number, customRate = 1400): PollinationHiveHireBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('hivesPlaced and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 0 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    hivesPlaced: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
