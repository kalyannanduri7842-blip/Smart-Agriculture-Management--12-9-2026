export interface MilkAntibioticScreenInput {
  chillerTempOk: boolean;
  antibioticNegative: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks dairy tanker intake if temperature >4C or antibiotic positive.
 */
export function verifyMilkAntibioticScreen(input: MilkAntibioticScreenInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.chillerTempOk) blockers.push('CHILLER_WARM');
  if (!input.antibioticNegative) blockers.push('ANTIBIOTIC_RESIDUE_POSITIVE');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
