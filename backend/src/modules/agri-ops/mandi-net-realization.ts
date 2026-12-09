/**
 * Computes net farmer realization after mandi commission (2%), hamali unloading, and transport cost.
 */
export function computeMandiNetRealization(
  quintalsSold: number,
  mandiRatePerQuintal: number,
  transportCostInr: number,
  commissionPct = 2.0
): { grossProceedsInr: number; netRealizedInr: number; effectivePricePerQuintal: number } {
  if (quintalsSold <= 0 || mandiRatePerQuintal <= 0) throw new Error('Invalid mandi sale inputs');
  const grossProceedsInr = quintalsSold * mandiRatePerQuintal;
  const commission = (grossProceedsInr * commissionPct) / 100;
  const hamali = quintalsSold * 15;
  const netRealizedInr = Number((grossProceedsInr - commission - hamali - transportCostInr).toFixed(2));
  return {
    grossProceedsInr,
    netRealizedInr,
    effectivePricePerQuintal: Number((netRealizedInr / quintalsSold).toFixed(2)),
  };
}
