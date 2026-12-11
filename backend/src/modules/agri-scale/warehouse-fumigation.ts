export interface WarehouseFumigationInput {
  stockInsured: boolean;
  moistureBelow13: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Gates warehouse receipt bank lending on fire cover & <13% moisture.
 */
export function verifyWarehouseFumigation(input: WarehouseFumigationInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.stockInsured) blockers.push('STOCK_UNINSURED');
  if (!input.moistureBelow13) blockers.push('MOISTURE_EXCEEDS_13');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
