import { verifyDripPumpInterlock } from '../../modules/agri-scale/drip-pump-interlock';

describe('verifyDripPumpInterlock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyDripPumpInterlock({ sumpWaterOk: false, filterDifferentialOk: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['SUMP_LOW_WATER']);

    expect(verifyDripPumpInterlock({ sumpWaterOk: true, filterDifferentialOk: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyDripPumpInterlock({ sumpWaterOk: false, filterDifferentialOk: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
