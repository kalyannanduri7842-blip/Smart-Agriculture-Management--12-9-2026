export interface SolarPumpUptimeKpi {
  solarPumpDays: number;
  scheduledDays: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks daytime solar pump operating availability across plots.
 */
export function computeSolarPumpUptime(solarPumpDays: number, scheduledDays: number): SolarPumpUptimeKpi {
  if (solarPumpDays < 0 || scheduledDays <= 0) {
    throw new Error('solarPumpDays must be non-negative and scheduledDays strictly positive');
  }
  const ratePct = Number(((solarPumpDays / scheduledDays) * 100).toFixed(2));
  return {
    solarPumpDays,
    scheduledDays,
    ratePct,
    meetsTarget: ratePct >= 94,
  };
}
