import { evaluateWheatWeevilHotspot } from '../../modules/agri-scale/wheat-weevil-hotspot';

describe('evaluateWheatWeevilHotspot', () => {
  it('classifies NORMAL, WARNING (>= 4), and CRITICAL (>= 8) C', () => {
    expect(evaluateWheatWeevilHotspot(2.4).severity).toBe('NORMAL');
    expect(evaluateWheatWeevilHotspot(6.0).severity).toBe('WARNING');
    const crit = evaluateWheatWeevilHotspot(9.6);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateWheatWeevilHotspot(-1)).toThrow('binDeltaC');
  });
});
