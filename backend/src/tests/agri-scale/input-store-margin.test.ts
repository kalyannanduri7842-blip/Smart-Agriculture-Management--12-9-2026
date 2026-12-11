import { allocateInputStoreMargin } from '../../modules/agri-scale/input-store-margin';

describe('allocateInputStoreMargin', () => {
  it('allocates 84%/9% and residual cleanly with penny-exact sum', () => {
    expect(allocateInputStoreMargin(1000)).toEqual({
      supplierCostInr: 840.0,
      storeOpsInr: 90.0,
      memberPatronageInr: 70.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateInputStoreMargin(-1)).toThrow('grossAmount');
  });
});
