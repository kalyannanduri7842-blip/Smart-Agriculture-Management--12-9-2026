import { computeSolarPumpUptime } from '../../modules/agri-scale/solar-pump-uptime';

describe('computeSolarPumpUptime', () => {
  it('computes ratio KPI against 94% SLA benchmark', () => {
    expect(computeSolarPumpUptime(98, 100).meetsTarget).toBe(true);
    expect(computeSolarPumpUptime(86, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeSolarPumpUptime(10, 0)).toThrow('scheduledDays');
  });
});
