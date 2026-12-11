import { allocateContractFarmingSplit } from '../../modules/agri-scale/contract-farming-split';

describe('allocateContractFarmingSplit', () => {
  it('allocates 25%/65% and residual cleanly with penny-exact sum', () => {
    expect(allocateContractFarmingSplit(1000)).toEqual({
      inputAdvanceRecoveryInr: 250.0,
      farmerBasePayoutInr: 650.0,
      qualityGradeBonusInr: 100.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateContractFarmingSplit(-1)).toThrow('grossAmount');
  });
});
