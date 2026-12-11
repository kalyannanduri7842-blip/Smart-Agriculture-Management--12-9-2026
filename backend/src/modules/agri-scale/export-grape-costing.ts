export interface ExportGrapeCostingSplit {
  vineyardGrowerInr: number;
  packPreCoolInr: number;
  oceanReeferFreightInr: number;
}

/**
 * Allocates FOB export box revenue across grower, pack/cooling, and freight.
 */
export function allocateExportGrapeCosting(grossAmount: number): ExportGrapeCostingSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const vineyardGrowerInr = Number((grossAmount * (54 / 100)).toFixed(2));
  const packPreCoolInr = Number((grossAmount * (22 / 100)).toFixed(2));
  const oceanReeferFreightInr = Number(Math.max(0, grossAmount - vineyardGrowerInr - packPreCoolInr).toFixed(2));
  return { vineyardGrowerInr, packPreCoolInr, oceanReeferFreightInr };
}
