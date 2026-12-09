/**
 * Determines whether mean pest trap catch crosses Economic Threshold Level (ETL = 5 moths/trap/night).
 */
export function evaluateIpmTrapAction(
  mothsCaughtPerTrapNight: number,
  etlThreshold = 5
): { action: 'MONITOR_ONLY' | 'RELEASE_TRICHOGRAMMA' | 'TARGETED_SPRAY'; etlExceeded: boolean } {
  if (mothsCaughtPerTrapNight < 0) throw new Error('Trap count cannot be negative');
  if (mothsCaughtPerTrapNight < etlThreshold) return { action: 'MONITOR_ONLY', etlExceeded: false };
  if (mothsCaughtPerTrapNight < etlThreshold * 2) return { action: 'RELEASE_TRICHOGRAMMA', etlExceeded: true };
  return { action: 'TARGETED_SPRAY', etlExceeded: true };
}
