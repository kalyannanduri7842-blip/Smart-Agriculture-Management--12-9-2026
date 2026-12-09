import { computeDripRuntime } from '../../modules/agri-ops/drip-irrigation-scheduler';

describe('computeDripRuntime', () => {
  it('computes drip runtime minutes factoring rain deduction and skips <5mm deficits', () => {
    expect(computeDripRuntime(50, 26, 4, 8)).toEqual({ irrigate: true, netDeficitMm: 20, runtimeMinutes: 150 });
    expect(computeDripRuntime(50, 42, 6, 8).irrigate).toBe(false);
  });
});
