import { computeFpoMspParityRate } from '../../modules/agri-scale/fpo-msp-parity-rate';

describe('computeFpoMspParityRate', () => {
  it('computes ratio KPI against 85% SLA benchmark', () => {
    expect(computeFpoMspParityRate(89, 100).meetsTarget).toBe(true);
    expect(computeFpoMspParityRate(77, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeFpoMspParityRate(10, 0)).toThrow('soldLots');
  });
});
