import { evaluatePondDissolvedO2 } from '../../modules/agri-scale/pond-dissolved-o2';

describe('evaluatePondDissolvedO2', () => {
  it('classifies NORMAL, WARNING (<= 4.5), and CRITICAL (<= 3.2) mg/L', () => {
    expect(evaluatePondDissolvedO2(6.3).severity).toBe('NORMAL');
    expect(evaluatePondDissolvedO2(3.85).severity).toBe('WARNING');
    const crit = evaluatePondDissolvedO2(2.24);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluatePondDissolvedO2(-1)).toThrow('doMgPerL');
  });
});
