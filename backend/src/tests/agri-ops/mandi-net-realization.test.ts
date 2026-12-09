import { computeMandiNetRealization } from '../../modules/agri-ops/mandi-net-realization';

describe('computeMandiNetRealization', () => {
  it('computes net grower realization after mandi charges and freight', () => {
    const res = computeMandiNetRealization(20, 2500, 1250, 2);
    expect(res.grossProceedsInr).toBe(50000);
    expect(res.netRealizedInr).toBe(47450);
    expect(res.effectivePricePerQuintal).toBe(2372.5);
  });
});
