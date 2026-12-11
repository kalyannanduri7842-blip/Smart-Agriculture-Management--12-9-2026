import { evaluatePotatoCo2Buildup } from '../../modules/agri-scale/potato-co2-buildup';

describe('evaluatePotatoCo2Buildup', () => {
  it('classifies NORMAL, WARNING (>= 2500), and CRITICAL (>= 4000) PPM', () => {
    expect(evaluatePotatoCo2Buildup(1500.0).severity).toBe('NORMAL');
    expect(evaluatePotatoCo2Buildup(3250.0).severity).toBe('WARNING');
    const crit = evaluatePotatoCo2Buildup(4800.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluatePotatoCo2Buildup(-1)).toThrow('storeCo2Ppm');
  });
});
