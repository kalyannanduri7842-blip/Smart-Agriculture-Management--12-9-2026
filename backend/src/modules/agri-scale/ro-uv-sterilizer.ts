export interface RoUvSterilizerInput {
  uvLampActive: boolean;
  reservoirDoOptimal: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents pythium root-rot outbreaks in closed NFT hydroponic loops.
 */
export function verifyRoUvSterilizer(input: RoUvSterilizerInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.uvLampActive) blockers.push('UV_STERILIZER_OFF');
  if (!input.reservoirDoOptimal) blockers.push('ANOXIC_NUTRIENT_TANK');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
