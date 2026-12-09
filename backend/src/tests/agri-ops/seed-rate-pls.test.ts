import { computeBulkSeedRequirementKg } from '../../modules/agri-ops/seed-rate-pls';

describe('computeBulkSeedRequirementKg', () => {
  it('scales bulk seed kg upward when germination or purity falls below 100%', () => {
    expect(computeBulkSeedRequirementKg(10, 96, 85, 5)).toBe(61.27);
  });
});
