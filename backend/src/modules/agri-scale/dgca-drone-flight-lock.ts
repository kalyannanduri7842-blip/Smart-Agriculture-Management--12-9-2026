export interface DgcaDroneFlightLockInput {
  dgcaUinActive: boolean;
  lipoBatteryAbove80: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Enforces valid drone UIN and pre-flight battery check before spray.
 */
export function verifyDgcaDroneFlightLock(input: DgcaDroneFlightLockInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.dgcaUinActive) blockers.push('DGCA_UIN_INVALID');
  if (!input.lipoBatteryAbove80) blockers.push('DRONE_BATTERY_LOW');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
