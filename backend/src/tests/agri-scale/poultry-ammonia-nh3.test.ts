import { evaluatePoultryAmmoniaNh3 } from '../../modules/agri-scale/poultry-ammonia-nh3';

describe('evaluatePoultryAmmoniaNh3', () => {
  it('classifies NORMAL, WARNING (>= 15), and CRITICAL (>= 25) PPM', () => {
    expect(evaluatePoultryAmmoniaNh3(9.0).severity).toBe('NORMAL');
    expect(evaluatePoultryAmmoniaNh3(20.0).severity).toBe('WARNING');
    const crit = evaluatePoultryAmmoniaNh3(30.0);
    expect(crit.severity).toBe('CRITICAL');
    expect(crit.actionRequired).toBe(true);
  });

  it('rejects negative or non-finite readings', () => {
    expect(() => evaluatePoultryAmmoniaNh3(-1)).toThrow('nh3Ppm');
  });
});
