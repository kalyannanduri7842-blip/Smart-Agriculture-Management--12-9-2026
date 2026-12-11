import { allocateCarbonCreditPayout } from '../../modules/agri-scale/carbon-credit-payout';

describe('allocateCarbonCreditPayout', () => {
  it('allocates 70%/15% and residual cleanly with penny-exact sum', () => {
    expect(allocateCarbonCreditPayout(1000)).toEqual({
      farmerStewardshipInr: 700.0,
      mrvAuditFeeInr: 150.0,
      fpoAggregationInr: 150.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateCarbonCreditPayout(-1)).toThrow('grossAmount');
  });
});
