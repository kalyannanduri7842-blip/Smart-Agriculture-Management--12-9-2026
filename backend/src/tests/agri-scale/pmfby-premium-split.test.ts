import { allocatePmfbyPremiumSplit } from '../../modules/agri-scale/pmfby-premium-split';

describe('allocatePmfbyPremiumSplit', () => {
  it('allocates 15%/42.5% and residual cleanly with penny-exact sum', () => {
    expect(allocatePmfbyPremiumSplit(1000)).toEqual({
      farmerPremiumCapInr: 150.0,
      stateSubsidyInr: 425.0,
      centralSubsidyInr: 425.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocatePmfbyPremiumSplit(-1)).toThrow('grossAmount');
  });
});
