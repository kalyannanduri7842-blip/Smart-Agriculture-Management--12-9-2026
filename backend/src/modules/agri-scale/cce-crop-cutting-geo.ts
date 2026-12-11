export interface CceCropCuttingGeoInput {
  geoVideoUploaded: boolean;
  officerCoSigned: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Validates crop cutting experiment claims via geotag & revenue officer.
 */
export function verifyCceCropCuttingGeo(input: CceCropCuttingGeoInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.geoVideoUploaded) blockers.push('CCE_GEO_MISSING');
  if (!input.officerCoSigned) blockers.push('REVENUE_SIGNOFF_PENDING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
