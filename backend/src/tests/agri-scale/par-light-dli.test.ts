import { evaluateParLightDli } from '../../modules/agri-scale/par-light-dli';

describe('evaluateParLightDli', () => {
  it('classifies NORMAL, WARNING (>= 1100), and CRITICAL (>= 1450) umol/m2s', () => {
    expect(evaluateParLightDli(660.0).severity).toBe('NORMAL');
    expect(evaluateParLightDli(1275.0).severity).toBe('WARNING');
    const crit = evaluateParLightDli(1740.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateParLightDli(-1)).toThrow('parUmol');
  });
});
