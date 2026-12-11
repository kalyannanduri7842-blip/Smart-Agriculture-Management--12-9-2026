export interface WashSanitizerPpmInput {
  sanitizerPpmInRange: boolean;
  turbidityAcceptable: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Ensures packhouse flume water sanitizer levels kill surface pathogens.
 */
export function verifyWashSanitizerPpm(input: WashSanitizerPpmInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.sanitizerPpmInRange) blockers.push('SANITIZER_OUT_OF_RANGE');
  if (!input.turbidityAcceptable) blockers.push('WATER_TURBID_CHANGE_NOW');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
