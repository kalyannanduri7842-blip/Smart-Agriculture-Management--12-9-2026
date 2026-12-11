export interface AdvisoryOpenRateKpi {
  openedAlerts: number;
  sentAlerts: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks actionable pest advisories acknowledged within 24 hours.
 */
export function computeAdvisoryOpenRate(openedAlerts: number, sentAlerts: number): AdvisoryOpenRateKpi {
  if (openedAlerts < 0 || sentAlerts <= 0) {
    throw new Error('openedAlerts must be non-negative and sentAlerts strictly positive');
  }
  const ratePct = Number(((openedAlerts / sentAlerts) * 100).toFixed(2));
  return {
    openedAlerts,
    sentAlerts,
    ratePct,
    meetsTarget: ratePct >= 70,
  };
}
