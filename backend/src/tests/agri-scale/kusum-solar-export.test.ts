import { allocateKusumSolarExport } from '../../modules/agri-scale/kusum-solar-export';

describe('allocateKusumSolarExport', () => {
  it('allocates 60%/30% and residual cleanly with penny-exact sum', () => {
    expect(allocateKusumSolarExport(1000)).toEqual({
      farmerSolarIncomeInr: 600.0,
      loanEscrowInr: 300.0,
      panelMaintenanceInr: 100.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateKusumSolarExport(-1)).toThrow('grossAmount');
  });
});
