import { evaluateOnionCureHumidity } from '../../modules/agri-scale/onion-cure-humidity';

describe('evaluateOnionCureHumidity', () => {
  it('classifies NORMAL, WARNING (>= 72), and CRITICAL (>= 82) %', () => {
    expect(evaluateOnionCureHumidity(43.2).severity).toBe('NORMAL');
    expect(evaluateOnionCureHumidity(77.0).severity).toBe('WARNING');
    const crit = evaluateOnionCureHumidity(98.4);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateOnionCureHumidity(-1)).toThrow('rhPct');
  });
});
