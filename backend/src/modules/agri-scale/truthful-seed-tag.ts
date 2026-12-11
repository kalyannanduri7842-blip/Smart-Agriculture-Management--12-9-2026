export interface TruthfulSeedTagInput {
  germinationLabOk: boolean;
  moistureSealed: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks retail seed distribution unless lot germination & moisture pass.
 */
export function verifyTruthfulSeedTag(input: TruthfulSeedTagInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.germinationLabOk) blockers.push('LOW_GERMINATION');
  if (!input.moistureSealed) blockers.push('SEED_MOISTURE_HIGH');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
