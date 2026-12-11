import { computePostharvestLossPct } from '../../modules/agri-scale/postharvest-loss-pct';

describe('computePostharvestLossPct', () => {
  it('computes ratio KPI against 4.5% SLA benchmark', () => {
    expect(computePostharvestLossPct(2.25, 100).meetsTarget).toBe(true);
    expect(computePostharvestLossPct(10.5, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computePostharvestLossPct(10, 0)).toThrow('harvestedKg');
  });
});
