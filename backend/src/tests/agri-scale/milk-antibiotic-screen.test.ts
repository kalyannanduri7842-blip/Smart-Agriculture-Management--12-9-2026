import { verifyMilkAntibioticScreen } from '../../modules/agri-scale/milk-antibiotic-screen';

describe('verifyMilkAntibioticScreen', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyMilkAntibioticScreen({ chillerTempOk: false, antibioticNegative: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['CHILLER_WARM']);

    expect(verifyMilkAntibioticScreen({ chillerTempOk: true, antibioticNegative: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyMilkAntibioticScreen({ chillerTempOk: false, antibioticNegative: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
