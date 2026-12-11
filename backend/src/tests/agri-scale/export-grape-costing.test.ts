import { allocateExportGrapeCosting } from '../../modules/agri-scale/export-grape-costing';

describe('allocateExportGrapeCosting', () => {
  it('allocates 54%/22% and residual cleanly with penny-exact sum', () => {
    expect(allocateExportGrapeCosting(1000)).toEqual({
      vineyardGrowerInr: 540.0,
      packPreCoolInr: 220.0,
      oceanReeferFreightInr: 240.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateExportGrapeCosting(-1)).toThrow('grossAmount');
  });
});
