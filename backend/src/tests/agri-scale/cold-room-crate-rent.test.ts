import { calculateColdRoomCrateRent } from '../../modules/agri-scale/cold-room-crate-rent';

describe('calculateColdRoomCrateRent', () => {
  it('waives allowance up to 3 and calculates billable overage', () => {
    expect(calculateColdRoomCrateRent(3).netPayable).toBe(0);
    const billed = calculateColdRoomCrateRent(13);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(189.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateColdRoomCrateRent(-5)).toThrow('crateDays');
  });
});
