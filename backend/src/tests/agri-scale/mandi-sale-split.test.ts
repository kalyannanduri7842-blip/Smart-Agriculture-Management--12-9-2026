import { allocateMandiSaleSplit } from '../../modules/agri-scale/mandi-sale-split';

describe('allocateMandiSaleSplit', () => {
  it('allocates 88%/5% and residual cleanly with penny-exact sum', () => {
    expect(allocateMandiSaleSplit(1000)).toEqual({
      farmerNetProceedsInr: 880.0,
      fpoHandlingFeeInr: 50.0,
      coldChainFreightInr: 70.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateMandiSaleSplit(-1)).toThrow('grossAmount');
  });
});
