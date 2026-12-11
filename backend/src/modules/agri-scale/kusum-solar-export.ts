export interface KusumSolarExportSplit {
  farmerSolarIncomeInr: number;
  loanEscrowInr: number;
  panelMaintenanceInr: number;
}

/**
 * Allocates surplus agri-PV kWh export proceeds across farmer, loan, and O&M.
 */
export function allocateKusumSolarExport(grossAmount: number): KusumSolarExportSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const farmerSolarIncomeInr = Number((grossAmount * (60 / 100)).toFixed(2));
  const loanEscrowInr = Number((grossAmount * (30 / 100)).toFixed(2));
  const panelMaintenanceInr = Number(Math.max(0, grossAmount - farmerSolarIncomeInr - loanEscrowInr).toFixed(2));
  return { farmerSolarIncomeInr, loanEscrowInr, panelMaintenanceInr };
}
