import { evaluatePolyhouseCo2Level } from '../../modules/agri-scale/polyhouse-co2-level';

describe('evaluatePolyhouseCo2Level', () => {
  it('classifies NORMAL, WARNING (<= 340), and CRITICAL (<= 260) PPM', () => {
    expect(evaluatePolyhouseCo2Level(476.0).severity).toBe('NORMAL');
    expect(evaluatePolyhouseCo2Level(300.0).severity).toBe('WARNING');
    const crit = evaluatePolyhouseCo2Level(182.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluatePolyhouseCo2Level(-1)).toThrow('co2Ppm');
  });
});
