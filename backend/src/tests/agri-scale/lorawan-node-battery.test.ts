import { evaluateLorawanNodeBattery } from '../../modules/agri-scale/lorawan-node-battery';

describe('evaluateLorawanNodeBattery', () => {
  it('classifies NORMAL, WARNING (<= 3.3), and CRITICAL (<= 3.05) V', () => {
    expect(evaluateLorawanNodeBattery(4.62).severity).toBe('NORMAL');
    expect(evaluateLorawanNodeBattery(3.17).severity).toBe('WARNING');
    const crit = evaluateLorawanNodeBattery(2.13);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateLorawanNodeBattery(-1)).toThrow('nodeVolts');
  });
});
