export interface IrrigationFertFlushInput {
  cleanWaterFlushDone: boolean;
  acidFlushVerified: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Requires 15m clean-water flush cycle to prevent emitter scaling.
 */
export function verifyIrrigationFertFlush(input: IrrigationFertFlushInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.cleanWaterFlushDone) blockers.push('EMITTER_CLOG_RISK');
  if (!input.acidFlushVerified) blockers.push('SCALE_BUILDUP');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
