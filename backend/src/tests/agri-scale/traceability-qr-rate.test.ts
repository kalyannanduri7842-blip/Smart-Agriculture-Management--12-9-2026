import { computeTraceabilityQrRate } from '../../modules/agri-scale/traceability-qr-rate';

describe('computeTraceabilityQrRate', () => {
  it('computes ratio KPI against 95% SLA benchmark', () => {
    expect(computeTraceabilityQrRate(99, 100).meetsTarget).toBe(true);
    expect(computeTraceabilityQrRate(87, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeTraceabilityQrRate(10, 0)).toThrow('totalCrates');
  });
});
