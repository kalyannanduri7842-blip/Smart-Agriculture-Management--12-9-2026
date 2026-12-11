import { verifyIrrigationFertFlush } from '../../modules/agri-scale/irrigation-fert-flush';

describe('verifyIrrigationFertFlush', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyIrrigationFertFlush({ cleanWaterFlushDone: false, acidFlushVerified: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['EMITTER_CLOG_RISK']);

    expect(verifyIrrigationFertFlush({ cleanWaterFlushDone: true, acidFlushVerified: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyIrrigationFertFlush({ cleanWaterFlushDone: false, acidFlushVerified: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
