import { verifyDgcaDroneFlightLock } from '../../modules/agri-scale/dgca-drone-flight-lock';

describe('verifyDgcaDroneFlightLock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyDgcaDroneFlightLock({ dgcaUinActive: false, lipoBatteryAbove80: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['DGCA_UIN_INVALID']);

    expect(verifyDgcaDroneFlightLock({ dgcaUinActive: true, lipoBatteryAbove80: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyDgcaDroneFlightLock({ dgcaUinActive: false, lipoBatteryAbove80: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
