import { verifyNpopOrganicBuffer } from '../../modules/agri-scale/npop-organic-buffer';

describe('verifyNpopOrganicBuffer', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyNpopOrganicBuffer({ bufferZoneIntact: false, zeroSyntheticVerified: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['SPRAY_DRIFT_RISK']);

    expect(verifyNpopOrganicBuffer({ bufferZoneIntact: true, zeroSyntheticVerified: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyNpopOrganicBuffer({ bufferZoneIntact: false, zeroSyntheticVerified: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
