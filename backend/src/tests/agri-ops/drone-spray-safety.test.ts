import { checkDroneSprayWindow } from '../../modules/agri-ops/drone-spray-safety';

describe('checkDroneSprayWindow', () => {
  it('blocks sorties during drift winds or excessive Delta-T evaporation', () => {
    const res = checkDroneSprayWindow(18, 9.5, false);
    expect(res.safeToFlyAndSpray).toBe(false);
    expect(res.reasons).toEqual(['HIGH_DRIFT_WIND', 'DELTA_T_EVAPORATION_UNSAFE']);
  });
});
