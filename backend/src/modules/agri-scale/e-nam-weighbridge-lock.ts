export interface ENamWeighbridgeLockInput {
  scaleCalibrated: boolean;
  farmerBankKycOk: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents auction settlement without calibrated weight and bank KYC.
 */
export function verifyENamWeighbridgeLock(input: ENamWeighbridgeLockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.scaleCalibrated) blockers.push('SCALE_UNCALIBRATED');
  if (!input.farmerBankKycOk) blockers.push('FARMER_KYC_PENDING');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
