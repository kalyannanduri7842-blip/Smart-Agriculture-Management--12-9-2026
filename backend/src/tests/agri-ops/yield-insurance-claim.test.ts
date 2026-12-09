import { computeCropIndemnityClaim } from '../../modules/agri-ops/yield-insurance-claim';

describe('computeCropIndemnityClaim', () => {
  it('pays proportional shortfall indemnity below notified threshold yield', () => {
    expect(computeCropIndemnityClaim(80000, 2000, 1400)).toBe(24000);
    expect(computeCropIndemnityClaim(80000, 2000, 2200)).toBe(0);
  });
});
