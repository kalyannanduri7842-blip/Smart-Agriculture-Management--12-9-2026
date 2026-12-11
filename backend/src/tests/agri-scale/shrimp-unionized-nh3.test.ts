import { evaluateShrimpUnionizedNh3 } from '../../modules/agri-scale/shrimp-unionized-nh3';

describe('evaluateShrimpUnionizedNh3', () => {
  it('classifies NORMAL, WARNING (>= 0.08), and CRITICAL (>= 0.15) PPM', () => {
    expect(evaluateShrimpUnionizedNh3(0.05).severity).toBe('NORMAL');
    expect(evaluateShrimpUnionizedNh3(0.11).severity).toBe('WARNING');
    const crit = evaluateShrimpUnionizedNh3(0.18);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluateShrimpUnionizedNh3(-1)).toThrow('ammoniaPpm');
  });
});
