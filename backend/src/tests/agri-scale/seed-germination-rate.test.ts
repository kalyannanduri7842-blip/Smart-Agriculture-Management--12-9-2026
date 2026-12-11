import { computeSeedGerminationRate } from '../../modules/agri-scale/seed-germination-rate';

describe('computeSeedGerminationRate', () => {
  it('computes ratio KPI against 88% SLA benchmark', () => {
    expect(computeSeedGerminationRate(92, 100).meetsTarget).toBe(true);
    expect(computeSeedGerminationRate(80, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeSeedGerminationRate(10, 0)).toThrow('seedsSown');
  });
});
