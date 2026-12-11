import { verifyRoUvSterilizer } from '../../modules/agri-scale/ro-uv-sterilizer';

describe('verifyRoUvSterilizer', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyRoUvSterilizer({ uvLampActive: false, reservoirDoOptimal: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['UV_STERILIZER_OFF']);

    expect(verifyRoUvSterilizer({ uvLampActive: true, reservoirDoOptimal: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyRoUvSterilizer({ uvLampActive: false, reservoirDoOptimal: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
