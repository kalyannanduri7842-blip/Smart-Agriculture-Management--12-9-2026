export interface ColdStoreUtilitySplit {
  gridEnergyInr: number;
  ammoniaPlantOpsInr: number;
  netStorageYieldInr: number;
}

/**
 * Splits cold-store rent revenue across utility power, refrigeration, and margin.
 */
export function allocateColdStoreUtility(grossAmount: number): ColdStoreUtilitySplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const gridEnergyInr = Number((grossAmount * (48 / 100)).toFixed(2));
  const ammoniaPlantOpsInr = Number((grossAmount * (22 / 100)).toFixed(2));
  const netStorageYieldInr = Number(Math.max(0, grossAmount - gridEnergyInr - ammoniaPlantOpsInr).toFixed(2));
  return { gridEnergyInr, ammoniaPlantOpsInr, netStorageYieldInr };
}
