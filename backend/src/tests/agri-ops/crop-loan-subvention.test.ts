import { calculateKccLoanInterest } from '../../modules/agri-ops/crop-loan-subvention';

describe('calculateKccLoanInterest', () => {
  it('applies 4% subsidized rate on timely repayment within INR 3L cap', () => {
    expect(calculateKccLoanInterest(200000, 365, true)).toBe(8000);
    expect(calculateKccLoanInterest(200000, 365, false)).toBe(14000);
  });
});
