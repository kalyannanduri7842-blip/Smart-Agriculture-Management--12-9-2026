import { verifyWarehouseFumigation } from '../../modules/agri-scale/warehouse-fumigation';

describe('verifyWarehouseFumigation', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyWarehouseFumigation({ stockInsured: false, moistureBelow13: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['STOCK_UNINSURED']);

    expect(verifyWarehouseFumigation({ stockInsured: true, moistureBelow13: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyWarehouseFumigation({ stockInsured: false, moistureBelow13: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
