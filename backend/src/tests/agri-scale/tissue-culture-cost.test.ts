import { allocateTissueCultureCost } from '../../modules/agri-scale/tissue-culture-cost';

describe('allocateTissueCultureCost', () => {
  it('allocates 45%/35% and residual cleanly with penny-exact sum', () => {
    expect(allocateTissueCultureCost(1000)).toEqual({
      tissueLabCostInr: 450.0,
      hardeningShadeInr: 350.0,
      crateLogisticsInr: 200.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateTissueCultureCost(-1)).toThrow('grossAmount');
  });
});
