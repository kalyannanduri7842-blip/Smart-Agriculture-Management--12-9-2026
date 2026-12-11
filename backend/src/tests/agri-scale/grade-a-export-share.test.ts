import { computeGradeAExportShare } from '../../modules/agri-scale/grade-a-export-share';

describe('computeGradeAExportShare', () => {
  it('computes ratio KPI against 72% SLA benchmark', () => {
    expect(computeGradeAExportShare(76, 100).meetsTarget).toBe(true);
    expect(computeGradeAExportShare(64, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeGradeAExportShare(10, 0)).toThrow('totalIntakeKg');
  });
});
