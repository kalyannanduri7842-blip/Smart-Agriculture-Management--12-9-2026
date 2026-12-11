import { calculateGraftedSaplingTrays } from '../../modules/agri-scale/grafted-sapling-trays';

describe('calculateGraftedSaplingTrays', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateGraftedSaplingTrays(2).netPayable).toBe(0);
    const billed = calculateGraftedSaplingTrays(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(2800.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateGraftedSaplingTrays(-5)).toThrow('trays');
  });
});
