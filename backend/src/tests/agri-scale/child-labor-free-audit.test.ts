import { verifyChildLaborFreeAudit } from '../../modules/agri-scale/child-labor-free-audit';

describe('verifyChildLaborFreeAudit', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyChildLaborFreeAudit({ wageRegisterSigned: false, ageVerificationPassed: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['WAGE_LOG_MISSING']);

    expect(verifyChildLaborFreeAudit({ wageRegisterSigned: true, ageVerificationPassed: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyChildLaborFreeAudit({ wageRegisterSigned: false, ageVerificationPassed: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
