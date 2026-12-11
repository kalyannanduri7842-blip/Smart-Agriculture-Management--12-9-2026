import { calculateReeferFarmPickup } from '../../modules/agri-scale/reefer-farm-pickup';

describe('calculateReeferFarmPickup', () => {
  it('waives allowance up to 25 and calculates billable overage', () => {
    expect(calculateReeferFarmPickup(25).netPayable).toBe(0);
    const billed = calculateReeferFarmPickup(35);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(399.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateReeferFarmPickup(-5)).toThrow('distanceKm');
  });
});
