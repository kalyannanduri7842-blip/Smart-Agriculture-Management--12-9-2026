/**
 * Sizes solar borewell PV array power (kWp) from daily water demand (m3), dynamic head (m), and peak sun hours.
 */
export function sizeSolarIrrigationPump(
  dailyVolumeM3: number,
  totalDynamicHeadMeters: number,
  peakSunHours = 5.5
): { hydraulicEnergyKwh: number; recommendedPvKwPeak: number } {
  if (dailyVolumeM3 <= 0 || totalDynamicHeadMeters <= 0) throw new Error('Invalid borewell pump inputs');
  const hydraulicEnergyKwh = Number(((dailyVolumeM3 * totalDynamicHeadMeters) / 367).toFixed(2));
  const systemEfficiency = 0.48;
  const recommendedPvKwPeak = Number((hydraulicEnergyKwh / (peakSunHours * systemEfficiency)).toFixed(2));
  return { hydraulicEnergyKwh, recommendedPvKwPeak };
}
