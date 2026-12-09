import { computeWaterProductivity } from '../../modules/agri-ops/water-productivity-kpi';

describe('computeWaterProductivity', () => {
  it('computes kg yield per cubic meter of total water used', () => {
    expect(computeWaterProductivity(6000, 3200, 800)).toBe(1.5);
  });
});
