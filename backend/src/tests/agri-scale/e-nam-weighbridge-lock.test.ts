import { verifyENamWeighbridgeLock } from '../../modules/agri-scale/e-nam-weighbridge-lock';

describe('verifyENamWeighbridgeLock', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyENamWeighbridgeLock({ scaleCalibrated: false, farmerBankKycOk: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['SCALE_UNCALIBRATED']);

    expect(verifyENamWeighbridgeLock({ scaleCalibrated: true, farmerBankKycOk: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyENamWeighbridgeLock({ scaleCalibrated: false, farmerBankKycOk: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
