import { computeFeedConversionRatio } from '../../modules/agri-scale/feed-conversion-ratio';

describe('computeFeedConversionRatio', () => {
  it('computes ratio KPI against 90% SLA benchmark', () => {
    expect(computeFeedConversionRatio(94, 100).meetsTarget).toBe(true);
    expect(computeFeedConversionRatio(82, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeFeedConversionRatio(10, 0)).toThrow('targetBenchmark');
  });
});
