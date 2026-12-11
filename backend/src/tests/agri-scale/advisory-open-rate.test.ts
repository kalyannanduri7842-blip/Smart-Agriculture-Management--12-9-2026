import { computeAdvisoryOpenRate } from '../../modules/agri-scale/advisory-open-rate';

describe('computeAdvisoryOpenRate', () => {
  it('computes ratio KPI against 70% SLA benchmark', () => {
    expect(computeAdvisoryOpenRate(74, 100).meetsTarget).toBe(true);
    expect(computeAdvisoryOpenRate(62, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeAdvisoryOpenRate(10, 0)).toThrow('sentAlerts');
  });
});
