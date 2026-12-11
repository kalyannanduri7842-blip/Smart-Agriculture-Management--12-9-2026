export interface InsectNetIntegrityInput {
  doubleDoorSealed: boolean;
  mesh40Intact: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Flags torn insect screens admitting whitefly/thrips vectors.
 */
export function verifyInsectNetIntegrity(input: InsectNetIntegrityInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.doubleDoorSealed) blockers.push('AIRLOCK_OPEN');
  if (!input.mesh40Intact) blockers.push('INSECT_SCREEN_TORN');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
