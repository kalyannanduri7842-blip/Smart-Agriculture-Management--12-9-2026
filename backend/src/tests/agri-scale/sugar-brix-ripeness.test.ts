import { evaluateSugarBrixRipeness } from '../../modules/agri-scale/sugar-brix-ripeness';

describe('evaluateSugarBrixRipeness', () => {
  it('classifies NORMAL, WARNING (<= 17), and CRITICAL (<= 14) %', () => {
    expect(evaluateSugarBrixRipeness(23.8).severity).toBe('NORMAL');
    expect(evaluateSugarBrixRipeness(15.5).severity).toBe('WARNING');
    const crit = evaluateSugarBrixRipeness(9.8);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateSugarBrixRipeness(-1)).toThrow('brixPct');
  });
});
