import { estimateSoilCarbonCredits } from '../../modules/agri-ops/soil-carbon-credits';

describe('estimateSoilCarbonCredits', () => {
  it('calculates combined no-till and cover-crop CO2e tons per hectare', () => {
    expect(estimateSoilCarbonCredits(10, true, true)).toBe(14);
  });
});
