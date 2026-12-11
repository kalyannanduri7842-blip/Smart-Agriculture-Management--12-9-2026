import { evaluateSubstrateCocopeatPh } from '../../modules/agri-scale/substrate-cocopeat-ph';

describe('evaluateSubstrateCocopeatPh', () => {
  it('classifies NORMAL, WARNING (>= 6.5), and CRITICAL (>= 7.2) pH', () => {
    expect(evaluateSubstrateCocopeatPh(3.9).severity).toBe('NORMAL');
    expect(evaluateSubstrateCocopeatPh(6.85).severity).toBe('WARNING');
    const crit = evaluateSubstrateCocopeatPh(8.64);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateSubstrateCocopeatPh(-1)).toThrow('runoffPh');
  });
});
