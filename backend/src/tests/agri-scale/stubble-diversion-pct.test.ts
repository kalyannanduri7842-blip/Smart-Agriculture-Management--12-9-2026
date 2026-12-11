import { computeStubbleDiversionPct } from '../../modules/agri-scale/stubble-diversion-pct';

describe('computeStubbleDiversionPct', () => {
  it('computes ratio KPI against 92% SLA benchmark', () => {
    expect(computeStubbleDiversionPct(96, 100).meetsTarget).toBe(true);
    expect(computeStubbleDiversionPct(84, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeStubbleDiversionPct(10, 0)).toThrow('harvestedAcres');
  });
});
