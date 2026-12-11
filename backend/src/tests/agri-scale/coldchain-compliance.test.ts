import { computeColdchainCompliance } from '../../modules/agri-scale/coldchain-compliance';

describe('computeColdchainCompliance', () => {
  it('computes ratio KPI against 96% SLA benchmark', () => {
    expect(computeColdchainCompliance(100.0, 100).meetsTarget).toBe(true);
    expect(computeColdchainCompliance(88, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeColdchainCompliance(10, 0)).toThrow('totalReeferTrips');
  });
});
