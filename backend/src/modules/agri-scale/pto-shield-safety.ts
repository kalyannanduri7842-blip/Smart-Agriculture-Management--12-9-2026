export interface PtoShieldSafetyInput {
  ptoGuardIntact: boolean;
  ropsBarSecured: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks custom-hiring tractor release with damaged PTO shield.
 */
export function verifyPtoShieldSafety(input: PtoShieldSafetyInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.ptoGuardIntact) blockers.push('EXPOSED_PTO_SHAFT');
  if (!input.ropsBarSecured) blockers.push('ROPS_MISSING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
