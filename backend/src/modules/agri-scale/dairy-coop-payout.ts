export interface DairyCoopPayoutSplit {
  dairyProducerPayInr: number;
  bmcChillingCostInr: number;
  coopBonusFundInr: number;
}

/**
 * Splits milk collection settlement across producer payout, cattle feed, and BMC.
 */
export function allocateDairyCoopPayout(grossAmount: number): DairyCoopPayoutSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const dairyProducerPayInr = Number((grossAmount * (82 / 100)).toFixed(2));
  const bmcChillingCostInr = Number((grossAmount * (10 / 100)).toFixed(2));
  const coopBonusFundInr = Number(Math.max(0, grossAmount - dairyProducerPayInr - bmcChillingCostInr).toFixed(2));
  return { dairyProducerPayInr, bmcChillingCostInr, coopBonusFundInr };
}
