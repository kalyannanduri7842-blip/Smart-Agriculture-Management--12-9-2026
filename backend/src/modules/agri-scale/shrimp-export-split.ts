export interface ShrimpExportSplitSplit {
  aquacultureFarmerInr: number;
  slurryIceHaulInr: number;
  processorMarginInr: number;
}

/**
 * Splits aquaculture pond-gate sales across farmer share, ice haul, and grading.
 */
export function allocateShrimpExportSplit(grossAmount: number): ShrimpExportSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const aquacultureFarmerInr = Number((grossAmount * (84 / 100)).toFixed(2));
  const slurryIceHaulInr = Number((grossAmount * (8 / 100)).toFixed(2));
  const processorMarginInr = Number(Math.max(0, grossAmount - aquacultureFarmerInr - slurryIceHaulInr).toFixed(2));
  return { aquacultureFarmerInr, slurryIceHaulInr, processorMarginInr };
}
