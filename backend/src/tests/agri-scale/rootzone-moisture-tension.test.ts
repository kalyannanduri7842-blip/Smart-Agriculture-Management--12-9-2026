import { evaluateRootzoneMoistureTension } from '../../modules/agri-scale/rootzone-moisture-tension';

describe('evaluateRootzoneMoistureTension', () => {
  it('classifies NORMAL, WARNING (>= 45), and CRITICAL (>= 70) kPa', () => {
    expect(evaluateRootzoneMoistureTension(27.0).severity).toBe('NORMAL');
    expect(evaluateRootzoneMoistureTension(57.5).severity).toBe('WARNING');
    const crit = evaluateRootzoneMoistureTension(84.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateRootzoneMoistureTension(-1)).toThrow('tensionKpa');
  });
});
