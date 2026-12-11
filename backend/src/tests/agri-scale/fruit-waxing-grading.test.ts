import { calculateFruitWaxingGrading } from '../../modules/agri-scale/fruit-waxing-grading';

describe('calculateFruitWaxingGrading', () => {
  it('waives allowance up to 500 and calculates billable overage', () => {
    expect(calculateFruitWaxingGrading(500).netPayable).toBe(0);
    const billed = calculateFruitWaxingGrading(510);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(36.75);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateFruitWaxingGrading(-5)).toThrow('excessKg');
  });
});
