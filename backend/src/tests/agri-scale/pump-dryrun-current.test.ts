import { evaluatePumpDryrunCurrent } from '../../modules/agri-scale/pump-dryrun-current';

describe('evaluatePumpDryrunCurrent', () => {
  it('classifies NORMAL, WARNING (>= 20), and CRITICAL (>= 35) %', () => {
    expect(evaluatePumpDryrunCurrent(12.0).severity).toBe('NORMAL');
    expect(evaluatePumpDryrunCurrent(27.5).severity).toBe('WARNING');
    const crit = evaluatePumpDryrunCurrent(42.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluatePumpDryrunCurrent(-1)).toThrow('ampDropPct');
  });
});
