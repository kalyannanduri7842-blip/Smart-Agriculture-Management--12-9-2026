import { verifyCceCropCuttingGeo } from '../../modules/agri-scale/cce-crop-cutting-geo';

describe('verifyCceCropCuttingGeo', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyCceCropCuttingGeo({ geoVideoUploaded: false, officerCoSigned: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['CCE_GEO_MISSING']);

    expect(verifyCceCropCuttingGeo({ geoVideoUploaded: true, officerCoSigned: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyCceCropCuttingGeo({ geoVideoUploaded: false, officerCoSigned: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
