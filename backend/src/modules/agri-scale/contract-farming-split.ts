export interface ContractFarmingSplitSplit {
  inputAdvanceRecoveryInr: number;
  farmerBasePayoutInr: number;
  qualityGradeBonusInr: number;
}

/**
 * Settles contract crop harvest between seed/fert advance, farmer net, and bonus.
 */
export function allocateContractFarmingSplit(grossAmount: number): ContractFarmingSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const inputAdvanceRecoveryInr = Number((grossAmount * (25 / 100)).toFixed(2));
  const farmerBasePayoutInr = Number((grossAmount * (65 / 100)).toFixed(2));
  const qualityGradeBonusInr = Number(Math.max(0, grossAmount - inputAdvanceRecoveryInr - farmerBasePayoutInr).toFixed(2));
  return { inputAdvanceRecoveryInr, farmerBasePayoutInr, qualityGradeBonusInr };
}
