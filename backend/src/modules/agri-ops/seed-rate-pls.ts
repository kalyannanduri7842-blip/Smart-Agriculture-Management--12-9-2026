/**
 * Computes required bulk seed weight (kg) given recommended PLS target, purity %, and germination %.
 */
export function computeBulkSeedRequirementKg(
  targetPlsKgPerAcre: number,
  purityPct: number,
  germinationPct: number,
  acres: number
): number {
  if (purityPct <= 0 || purityPct > 100 || germinationPct <= 0 || germinationPct > 100 || acres <= 0) {
    throw new Error('Invalid seed purity, germination, or acreage');
  }
  const plsFraction = (purityPct / 100) * (germinationPct / 100);
  return Number(((targetPlsKgPerAcre / plsFraction) * acres).toFixed(2));
}
