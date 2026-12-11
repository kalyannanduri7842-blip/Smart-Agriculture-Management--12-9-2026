export interface SeedMultiplicationSplit {
  seedGrowerBonusInr: number;
  gradingTreatingInr: number;
  icarBreederRoyaltyInr: number;
}

/**
 * Allocates certified seed sales across grower premium, processing, and royalty.
 */
export function allocateSeedMultiplication(grossAmount: number): SeedMultiplicationSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const seedGrowerBonusInr = Number((grossAmount * (74 / 100)).toFixed(2));
  const gradingTreatingInr = Number((grossAmount * (16 / 100)).toFixed(2));
  const icarBreederRoyaltyInr = Number(Math.max(0, grossAmount - seedGrowerBonusInr - gradingTreatingInr).toFixed(2));
  return { seedGrowerBonusInr, gradingTreatingInr, icarBreederRoyaltyInr };
}
