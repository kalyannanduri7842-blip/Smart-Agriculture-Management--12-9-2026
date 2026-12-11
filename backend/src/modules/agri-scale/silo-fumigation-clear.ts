export interface SiloFumigationClearInput {
  phosphineZeroPpm: boolean;
  aerationFansCompleted: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks silo worker entry until phosphine gas PPM clears safe levels.
 */
export function verifySiloFumigationClear(input: SiloFumigationClearInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.phosphineZeroPpm) blockers.push('TOXIC_GAS_DETECTED');
  if (!input.aerationFansCompleted) blockers.push('AERATION_INCOMPLETE');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
