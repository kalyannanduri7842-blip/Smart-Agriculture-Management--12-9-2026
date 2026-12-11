export interface ChcTractorSplitSplit {
  equipmentOwnerInr: number;
  operatorWageInr: number;
  dieselMaintenanceInr: number;
}

/**
 * Splits hourly implement rental receipts across owner, operator, and fuel.
 */
export function allocateChcTractorSplit(grossAmount: number): ChcTractorSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const equipmentOwnerInr = Number((grossAmount * (45 / 100)).toFixed(2));
  const operatorWageInr = Number((grossAmount * (20 / 100)).toFixed(2));
  const dieselMaintenanceInr = Number(Math.max(0, grossAmount - equipmentOwnerInr - operatorWageInr).toFixed(2));
  return { equipmentOwnerInr, operatorWageInr, dieselMaintenanceInr };
}
