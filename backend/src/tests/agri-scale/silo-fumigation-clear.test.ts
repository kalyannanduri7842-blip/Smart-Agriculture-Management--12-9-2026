import { verifySiloFumigationClear } from '../../modules/agri-scale/silo-fumigation-clear';

describe('verifySiloFumigationClear', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifySiloFumigationClear({ phosphineZeroPpm: false, aerationFansCompleted: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['TOXIC_GAS_DETECTED']);

    expect(verifySiloFumigationClear({ phosphineZeroPpm: true, aerationFansCompleted: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifySiloFumigationClear({ phosphineZeroPpm: false, aerationFansCompleted: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
