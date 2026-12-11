import { evaluateSoilSalinityEc } from '../../modules/agri-scale/soil-salinity-ec';

describe('evaluateSoilSalinityEc', () => {
  it('classifies NORMAL, WARNING (>= 2.4), and CRITICAL (>= 4.0) dS/m', () => {
    expect(evaluateSoilSalinityEc(1.44).severity).toBe('NORMAL');
    expect(evaluateSoilSalinityEc(3.2).severity).toBe('WARNING');
    const crit = evaluateSoilSalinityEc(4.8);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateSoilSalinityEc(-1)).toThrow('ecDsPerM');
  });
});
