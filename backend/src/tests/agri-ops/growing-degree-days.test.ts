import { calculateDailyGdd } from '../../modules/agri-ops/growing-degree-days';

describe('calculateDailyGdd', () => {
  it('applies upper cutoff ceiling at 30C and floor at crop Tbase', () => {
    expect(calculateDailyGdd(34, 18, 10)).toBe(14);
    expect(calculateDailyGdd(12, 6, 10)).toBe(1);
  });
});
