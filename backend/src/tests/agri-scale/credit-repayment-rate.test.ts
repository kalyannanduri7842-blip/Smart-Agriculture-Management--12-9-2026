import { computeCreditRepaymentRate } from '../../modules/agri-scale/credit-repayment-rate';

describe('computeCreditRepaymentRate', () => {
  it('computes ratio KPI against 94% SLA benchmark', () => {
    expect(computeCreditRepaymentRate(98, 100).meetsTarget).toBe(true);
    expect(computeCreditRepaymentRate(86, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeCreditRepaymentRate(10, 0)).toThrow('disbursedLoans');
  });
});
