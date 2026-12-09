import { checkHarvestPhiCompliance } from '../../modules/agri-ops/preharvest-mrl-gate';

describe('checkHarvestPhiCompliance', () => {
  it('locks harvest until PHI clearance period completes', () => {
    expect(checkHarvestPhiCompliance(9, 14)).toEqual({ harvestAllowed: false, waitDaysRemaining: 5 });
    expect(checkHarvestPhiCompliance(15, 14)).toEqual({ harvestAllowed: true, waitDaysRemaining: 0 });
  });
});
