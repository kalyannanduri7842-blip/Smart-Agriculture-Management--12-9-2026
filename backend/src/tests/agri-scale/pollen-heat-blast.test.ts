import { evaluatePollenHeatBlast } from '../../modules/agri-scale/pollen-heat-blast';

describe('evaluatePollenHeatBlast', () => {
  it('classifies NORMAL, WARNING (>= 36), and CRITICAL (>= 40) C', () => {
    expect(evaluatePollenHeatBlast(21.6).severity).toBe('NORMAL');
    expect(evaluatePollenHeatBlast(38.0).severity).toBe('WARNING');
    const crit = evaluatePollenHeatBlast(48.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluatePollenHeatBlast(-1)).toThrow('dayPeakC');
  });
});
