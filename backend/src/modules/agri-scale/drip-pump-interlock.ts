export interface DripPumpInterlockInput {
  sumpWaterOk: boolean;
  filterDifferentialOk: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents drip valve cycling if filter pressure or sump level fails.
 */
export function verifyDripPumpInterlock(input: DripPumpInterlockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.sumpWaterOk) blockers.push('SUMP_LOW_WATER');
  if (!input.filterDifferentialOk) blockers.push('FILTER_CLOGGED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
