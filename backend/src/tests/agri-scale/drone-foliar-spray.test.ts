import { calculateDroneFoliarSpray } from '../../modules/agri-scale/drone-foliar-spray';

describe('calculateDroneFoliarSpray', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateDroneFoliarSpray(0).netPayable).toBe(0);
    const billed = calculateDroneFoliarSpray(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(5775.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateDroneFoliarSpray(-5)).toThrow('acresSprayed');
  });
});
