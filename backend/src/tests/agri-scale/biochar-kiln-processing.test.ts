import { calculateBiocharKilnProcessing } from '../../modules/agri-scale/biochar-kiln-processing';

describe('calculateBiocharKilnProcessing', () => {
  it('waives allowance up to 1 and calculates billable overage', () => {
    expect(calculateBiocharKilnProcessing(1).netPayable).toBe(0);
    const billed = calculateBiocharKilnProcessing(11);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(8925.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateBiocharKilnProcessing(-5)).toThrow('stubbleTons');
  });
});
