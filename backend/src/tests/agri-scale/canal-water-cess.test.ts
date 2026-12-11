import { calculateCanalWaterCess } from '../../modules/agri-scale/canal-water-cess';

describe('calculateCanalWaterCess', () => {
  it('waives allowance up to 500 and calculates billable overage', () => {
    expect(calculateCanalWaterCess(500).netPayable).toBe(0);
    const billed = calculateCanalWaterCess(510);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(15.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateCanalWaterCess(-5)).toThrow('cubicMeters');
  });
});
