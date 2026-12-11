import { computeFpoMemberRetention } from '../../modules/agri-scale/fpo-member-retention';

describe('computeFpoMemberRetention', () => {
  it('computes ratio KPI against 82% SLA benchmark', () => {
    expect(computeFpoMemberRetention(86, 100).meetsTarget).toBe(true);
    expect(computeFpoMemberRetention(74, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeFpoMemberRetention(10, 0)).toThrow('enrolledFarmers');
  });
});
