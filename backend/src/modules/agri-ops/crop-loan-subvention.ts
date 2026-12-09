/**
 * Computes effective KCC short-term crop loan interest after 3% prompt-repayment subvention (7% -> 4% up to INR 3L).
 */
export function calculateKccLoanInterest(principalInr: number, daysBorrowed: number, repaidOnTime: boolean): number {
  if (principalInr <= 0 || daysBorrowed <= 0) throw new Error('Invalid crop loan inputs');
  const cappedEligible = Math.min(300000, principalInr);
  const excessPrincipal = Math.max(0, principalInr - cappedEligible);
  const eligibleRate = repaidOnTime ? 0.04 : 0.07;
  const standardRate = 0.09;
  const yearFrac = daysBorrowed / 365;
  return Number(((cappedEligible * eligibleRate + excessPrincipal * standardRate) * yearFrac).toFixed(2));
}
