import { calculateNablSoilHealthCard } from '../../modules/agri-scale/nabl-soil-health-card';

describe('calculateNablSoilHealthCard', () => {
  it('waives allowance up to 1 and calculates billable overage', () => {
    expect(calculateNablSoilHealthCard(1).netPayable).toBe(0);
    const billed = calculateNablSoilHealthCard(11);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(4130.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateNablSoilHealthCard(-5)).toThrow('samples');
  });
});
