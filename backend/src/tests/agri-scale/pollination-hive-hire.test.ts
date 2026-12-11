import { calculatePollinationHiveHire } from '../../modules/agri-scale/pollination-hive-hire';

describe('calculatePollinationHiveHire', () => {
  it('waives allowance up to 1 and calculates billable overage', () => {
    expect(calculatePollinationHiveHire(1).netPayable).toBe(0);
    const billed = calculatePollinationHiveHire(11);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(14000.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculatePollinationHiveHire(-5)).toThrow('hivesPlaced');
  });
});
