import { calculateGrainDryerMoisture } from '../../modules/agri-scale/grain-dryer-moisture';

describe('calculateGrainDryerMoisture', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateGrainDryerMoisture(0).netPayable).toBe(0);
    const billed = calculateGrainDryerMoisture(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(1470.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateGrainDryerMoisture(-5)).toThrow('pctPointsAbove14');
  });
});
