import { verifyExportPhytoCert } from '../../modules/agri-scale/export-phyto-cert';

describe('verifyExportPhytoCert', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyExportPhytoCert({ mrlLabCleared: false, phytosanitaryIssued: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['MRL_LAB_PENDING']);

    expect(verifyExportPhytoCert({ mrlLabCleared: true, phytosanitaryIssued: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyExportPhytoCert({ mrlLabCleared: false, phytosanitaryIssued: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
