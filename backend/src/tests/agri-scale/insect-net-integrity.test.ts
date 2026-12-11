import { verifyInsectNetIntegrity } from '../../modules/agri-scale/insect-net-integrity';

describe('verifyInsectNetIntegrity', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyInsectNetIntegrity({ doubleDoorSealed: false, mesh40Intact: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['AIRLOCK_OPEN']);

    expect(verifyInsectNetIntegrity({ doubleDoorSealed: true, mesh40Intact: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyInsectNetIntegrity({ doubleDoorSealed: false, mesh40Intact: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
