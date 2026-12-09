/**
 * Assesses post-harvest silo aeration risk using grain moisture % and internal bin temperature.
 */
export function assessSiloSpoilageRisk(
  moisturePct: number,
  binTempC: number
): { riskLevel: 'SAFE' | 'AERATE_BIN' | 'CRITICAL_MYCOTOXIN_RISK'; requireDryerRun: boolean } {
  if (moisturePct > 15.5 || (moisturePct >= 14 && binTempC >= 30)) {
    return { riskLevel: 'CRITICAL_MYCOTOXIN_RISK', requireDryerRun: true };
  }
  if (moisturePct > 13.5 || binTempC > 26) {
    return { riskLevel: 'AERATE_BIN', requireDryerRun: false };
  }
  return { riskLevel: 'SAFE', requireDryerRun: false };
}
