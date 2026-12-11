import { evaluateCanopyNdviVigor } from '../../modules/agri-scale/canopy-ndvi-vigor';

describe('evaluateCanopyNdviVigor', () => {
  it('classifies NORMAL, WARNING (<= 55), and CRITICAL (<= 38) idx', () => {
    expect(evaluateCanopyNdviVigor(77.0).severity).toBe('NORMAL');
    expect(evaluateCanopyNdviVigor(46.5).severity).toBe('WARNING');
    const crit = evaluateCanopyNdviVigor(26.6);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateCanopyNdviVigor(-1)).toThrow('ndviX100');
  });
});
