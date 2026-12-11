import { calculateHermeticGrainBags } from '../../modules/agri-scale/hermetic-grain-bags';

describe('calculateHermeticGrainBags', () => {
  it('waives allowance up to 5 and calculates billable overage', () => {
    expect(calculateHermeticGrainBags(5).netPayable).toBe(0);
    const billed = calculateHermeticGrainBags(15);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(1732.5);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateHermeticGrainBags(-5)).toThrow('bags');
  });
});
