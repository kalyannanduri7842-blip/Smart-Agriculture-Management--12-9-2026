export interface GradeAExportShareKpi {
  gradeAKg: number;
  totalIntakeKg: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures premium export-grade cartons vs total sorted intake.
 */
export function computeGradeAExportShare(gradeAKg: number, totalIntakeKg: number): GradeAExportShareKpi {
  if (gradeAKg < 0 || totalIntakeKg <= 0) {
    throw new Error('gradeAKg must be non-negative and totalIntakeKg strictly positive');
  }
  const ratePct = Number(((gradeAKg / totalIntakeKg) * 100).toFixed(2));
  return {
    gradeAKg,
    totalIntakeKg,
    ratePct,
    meetsTarget: ratePct >= 72,
  };
}
