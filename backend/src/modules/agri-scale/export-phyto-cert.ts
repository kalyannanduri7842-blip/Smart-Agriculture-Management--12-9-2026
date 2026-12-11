export interface ExportPhytoCertInput {
  mrlLabCleared: boolean;
  phytosanitaryIssued: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Blocks export packhouse dispatch lacking MRL lab and Phyto certs.
 */
export function verifyExportPhytoCert(input: ExportPhytoCertInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.mrlLabCleared) blockers.push('MRL_LAB_PENDING');
  if (!input.phytosanitaryIssued) blockers.push('PHYTO_CERT_MISSING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
