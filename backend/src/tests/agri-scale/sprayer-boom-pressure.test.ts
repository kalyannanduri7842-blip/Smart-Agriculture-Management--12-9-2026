import { evaluateSprayerBoomPressure } from '../../modules/agri-scale/sprayer-boom-pressure';

describe('evaluateSprayerBoomPressure', () => {
  it('classifies NORMAL, WARNING (>= 8), and CRITICAL (>= 16) PSI', () => {
    expect(evaluateSprayerBoomPressure(4.8).severity).toBe('NORMAL');
    expect(evaluateSprayerBoomPressure(12.0).severity).toBe('WARNING');
    const crit = evaluateSprayerBoomPressure(19.2);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateSprayerBoomPressure(-1)).toThrow('psiDeviation');
  });
});
