export interface DripAutomationShareKpi {
  automatedAcres: number;
  irrigatedAcres: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks irrigated area managed by automated moisture loops.
 */
export function computeDripAutomationShare(automatedAcres: number, irrigatedAcres: number): DripAutomationShareKpi {
  if (automatedAcres < 0 || irrigatedAcres <= 0) {
    throw new Error('automatedAcres must be non-negative and irrigatedAcres strictly positive');
  }
  const ratePct = Number(((automatedAcres / irrigatedAcres) * 100).toFixed(2));
  return {
    automatedAcres,
    irrigatedAcres,
    ratePct,
    meetsTarget: ratePct >= 65,
  };
}
