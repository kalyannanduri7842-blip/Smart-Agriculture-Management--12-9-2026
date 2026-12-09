import { recommendSoilNutrientDose } from '../../modules/agri-ops/npk-dosing-engine';

describe('recommendSoilNutrientDose', () => {
  it('converts nitrogen deficit to 46%-N urea dosage and flags acidic pH < 5.5', () => {
    const res = recommendSoilNutrientDose([120, 60, 40], [74, 40, 40], 5.2);
    expect(res.deficitNitrogenKg).toBe(46);
    expect(res.ureaKgPerHa).toBe(100);
    expect(res.limeRequired).toBe(true);
  });
});
