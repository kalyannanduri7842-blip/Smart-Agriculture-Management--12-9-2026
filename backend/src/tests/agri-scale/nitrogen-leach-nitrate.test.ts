import { evaluateNitrogenLeachNitrate } from '../../modules/agri-scale/nitrogen-leach-nitrate';

describe('evaluateNitrogenLeachNitrate', () => {
  it('classifies NORMAL, WARNING (>= 45), and CRITICAL (>= 80) PPM', () => {
    expect(evaluateNitrogenLeachNitrate(27.0).severity).toBe('NORMAL');
    expect(evaluateNitrogenLeachNitrate(62.5).severity).toBe('WARNING');
    const crit = evaluateNitrogenLeachNitrate(96.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateNitrogenLeachNitrate(-1)).toThrow('nitratePpm');
  });
});
