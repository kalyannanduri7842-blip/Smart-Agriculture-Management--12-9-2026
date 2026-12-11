export interface IotSensorUptimeKpi {
  onlineSensors: number;
  deployedSensors: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks online solar soil nodes across active crop seasons.
 */
export function computeIotSensorUptime(onlineSensors: number, deployedSensors: number): IotSensorUptimeKpi {
  if (onlineSensors < 0 || deployedSensors <= 0) {
    throw new Error('onlineSensors must be non-negative and deployedSensors strictly positive');
  }
  const ratePct = Number(((onlineSensors / deployedSensors) * 100).toFixed(2));
  return {
    onlineSensors,
    deployedSensors,
    ratePct,
    meetsTarget: ratePct >= 95,
  };
}
