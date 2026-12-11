export interface NpopOrganicBufferInput {
  bufferZoneIntact: boolean;
  zeroSyntheticVerified: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Protects organic certification via buffer distance & input log check.
 */
export function verifyNpopOrganicBuffer(input: NpopOrganicBufferInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.bufferZoneIntact) blockers.push('SPRAY_DRIFT_RISK');
  if (!input.zeroSyntheticVerified) blockers.push('SYNTHETIC_INPUT_FLAGGED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
