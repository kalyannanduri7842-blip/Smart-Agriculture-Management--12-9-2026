import { allocateDairyCoopPayout } from '../../modules/agri-scale/dairy-coop-payout';

describe('allocateDairyCoopPayout', () => {
  it('allocates 82%/10% and residual cleanly with penny-exact sum', () => {
    expect(allocateDairyCoopPayout(1000)).toEqual({
      dairyProducerPayInr: 820.0,
      bmcChillingCostInr: 100.0,
      coopBonusFundInr: 80.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateDairyCoopPayout(-1)).toThrow('grossAmount');
  });
});
