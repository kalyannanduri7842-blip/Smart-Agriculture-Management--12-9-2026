import { verifyTruthfulSeedTag } from '../../modules/agri-scale/truthful-seed-tag';

describe('verifyTruthfulSeedTag', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyTruthfulSeedTag({ germinationLabOk: false, moistureSealed: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['LOW_GERMINATION']);

    expect(verifyTruthfulSeedTag({ germinationLabOk: true, moistureSealed: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyTruthfulSeedTag({ germinationLabOk: false, moistureSealed: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
