import { allocateShrimpExportSplit } from '../../modules/agri-scale/shrimp-export-split';

describe('allocateShrimpExportSplit', () => {
  it('allocates 84%/8% and residual cleanly with penny-exact sum', () => {
    expect(allocateShrimpExportSplit(1000)).toEqual({
      aquacultureFarmerInr: 840.0,
      slurryIceHaulInr: 80.0,
      processorMarginInr: 80.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateShrimpExportSplit(-1)).toThrow('grossAmount');
  });
});
