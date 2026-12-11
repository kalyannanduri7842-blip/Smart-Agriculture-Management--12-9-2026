import { computeIotSensorUptime } from '../../modules/agri-scale/iot-sensor-uptime';

describe('computeIotSensorUptime', () => {
  it('computes ratio KPI against 95% SLA benchmark', () => {
    expect(computeIotSensorUptime(99, 100).meetsTarget).toBe(true);
    expect(computeIotSensorUptime(87, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeIotSensorUptime(10, 0)).toThrow('deployedSensors');
  });
});
