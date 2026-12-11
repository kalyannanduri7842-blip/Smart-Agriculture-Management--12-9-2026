import { computeDripAutomationShare } from '../../modules/agri-scale/drip-automation-share';

describe('computeDripAutomationShare', () => {
  it('computes ratio KPI against 65% SLA benchmark', () => {
    expect(computeDripAutomationShare(69, 100).meetsTarget).toBe(true);
    expect(computeDripAutomationShare(57, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeDripAutomationShare(10, 0)).toThrow('irrigatedAcres');
  });
});
