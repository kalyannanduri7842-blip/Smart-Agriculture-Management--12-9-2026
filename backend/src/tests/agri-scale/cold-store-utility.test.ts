import { allocateColdStoreUtility } from '../../modules/agri-scale/cold-store-utility';

describe('allocateColdStoreUtility', () => {
  it('allocates 48%/22% and residual cleanly with penny-exact sum', () => {
    expect(allocateColdStoreUtility(1000)).toEqual({
      gridEnergyInr: 480.0,
      ammoniaPlantOpsInr: 220.0,
      netStorageYieldInr: 300.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateColdStoreUtility(-1)).toThrow('grossAmount');
  });
});
