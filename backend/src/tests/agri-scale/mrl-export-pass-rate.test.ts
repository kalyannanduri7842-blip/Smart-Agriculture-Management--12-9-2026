import { computeMrlExportPassRate } from '../../modules/agri-scale/mrl-export-pass-rate';

describe('computeMrlExportPassRate', () => {
  it('computes ratio KPI against 98% SLA benchmark', () => {
    expect(computeMrlExportPassRate(100.0, 100).meetsTarget).toBe(true);
    expect(computeMrlExportPassRate(90, 100).meetsTarget).toBe(false);
  });

  it('rejects zero or negative denominator', () => {
    expect(() => computeMrlExportPassRate(10, 0)).toThrow('testedBatches');
  });
});
