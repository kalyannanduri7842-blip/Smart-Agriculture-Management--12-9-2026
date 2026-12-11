export interface CreditRepaymentRateKpi {
  timelyRepaid: number;
  disbursedLoans: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures cooperative seasonal input loans repaid by due date.
 */
export function computeCreditRepaymentRate(timelyRepaid: number, disbursedLoans: number): CreditRepaymentRateKpi {
  if (timelyRepaid < 0 || disbursedLoans <= 0) {
    throw new Error('timelyRepaid must be non-negative and disbursedLoans strictly positive');
  }
  const ratePct = Number(((timelyRepaid / disbursedLoans) * 100).toFixed(2));
  return {
    timelyRepaid,
    disbursedLoans,
    ratePct,
    meetsTarget: ratePct >= 94,
  };
}
