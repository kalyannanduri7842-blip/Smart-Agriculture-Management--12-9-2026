import { evaluateOrchardFrostFreeze } from '../../modules/agri-scale/orchard-frost-freeze';

describe('evaluateOrchardFrostFreeze', () => {
  it('classifies NORMAL, WARNING (<= 2.5), and CRITICAL (<= 0.5) C', () => {
    expect(evaluateOrchardFrostFreeze(3.5).severity).toBe('NORMAL');
    expect(evaluateOrchardFrostFreeze(1.5).severity).toBe('WARNING');
    const crit = evaluateOrchardFrostFreeze(0.35);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateOrchardFrostFreeze(-1)).toThrow('canopyTempC');
  });
});
