import { verifyPtoShieldSafety } from '../../modules/agri-scale/pto-shield-safety';

describe('verifyPtoShieldSafety', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyPtoShieldSafety({ ptoGuardIntact: false, ropsBarSecured: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['EXPOSED_PTO_SHAFT']);

    expect(verifyPtoShieldSafety({ ptoGuardIntact: true, ropsBarSecured: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyPtoShieldSafety({ ptoGuardIntact: false, ropsBarSecured: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
