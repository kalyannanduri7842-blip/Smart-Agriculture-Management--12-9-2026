import { computeIrrigationUniformity } from '../../modules/agri-scale/irrigation-uniformity';

describe('computeIrrigationUniformity', () => {
  it('computes ratio KPI against 90% SLA benchmark', () => {
    expect(computeIrrigationUniformity(94, 100).meetsTarget).toBe(true);
    expect(computeIrrigationUniformity(82, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeIrrigationUniformity(10, 0)).toThrow('avgEmitterFlow');
  });
});
