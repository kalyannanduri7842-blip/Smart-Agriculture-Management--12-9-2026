/**
 * Enforces Pre-Harvest Interval (PHI) days to prevent export pesticide MRL violations.
 */
export function checkHarvestPhiCompliance(daysSinceLastSpray: number, requiredPhiDays: number): { harvestAllowed: boolean; waitDaysRemaining: number } {
  if (daysSinceLastSpray < 0 || requiredPhiDays < 0) throw new Error('Days cannot be negative');
  const waitDaysRemaining = Math.max(0, requiredPhiDays - daysSinceLastSpray);
  return { harvestAllowed: waitDaysRemaining === 0, waitDaysRemaining };
}
