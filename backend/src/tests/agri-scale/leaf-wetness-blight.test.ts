import { evaluateLeafWetnessBlight } from '../../modules/agri-scale/leaf-wetness-blight';

describe('evaluateLeafWetnessBlight', () => {
  it('classifies NORMAL, WARNING (>= 10), and CRITICAL (>= 16) hrs', () => {
    expect(evaluateLeafWetnessBlight(6.0).severity).toBe('NORMAL');
    expect(evaluateLeafWetnessBlight(13.0).severity).toBe('WARNING');
    const crit = evaluateLeafWetnessBlight(19.2);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateLeafWetnessBlight(-1)).toThrow('wetHours');
  });
});
