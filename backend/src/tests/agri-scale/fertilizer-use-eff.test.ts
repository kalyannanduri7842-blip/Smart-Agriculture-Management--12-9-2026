import { computeFertilizerUseEff } from '../../modules/agri-scale/fertilizer-use-eff';

describe('computeFertilizerUseEff', () => {
  it('computes ratio KPI against 58% SLA benchmark', () => {
    expect(computeFertilizerUseEff(62, 100).meetsTarget).toBe(true);
    expect(computeFertilizerUseEff(50, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeFertilizerUseEff(10, 0)).toThrow('appliedNutrient');
  });
});
