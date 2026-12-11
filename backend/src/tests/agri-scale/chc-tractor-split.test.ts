import { allocateChcTractorSplit } from '../../modules/agri-scale/chc-tractor-split';

describe('allocateChcTractorSplit', () => {
  it('allocates 45%/20% and residual cleanly with penny-exact sum', () => {
    expect(allocateChcTractorSplit(1000)).toEqual({
      equipmentOwnerInr: 450.0,
      operatorWageInr: 200.0,
      dieselMaintenanceInr: 350.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateChcTractorSplit(-1)).toThrow('grossAmount');
  });
});
