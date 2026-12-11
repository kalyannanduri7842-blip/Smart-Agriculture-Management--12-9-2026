import { calculateLaserLandLeveler } from '../../modules/agri-scale/laser-land-leveler';

describe('calculateLaserLandLeveler', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateLaserLandLeveler(2).netPayable).toBe(0);
    const billed = calculateLaserLandLeveler(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(11550.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateLaserLandLeveler(-5)).toThrow('hours');
  });
});
