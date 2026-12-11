import { calculateTrichodermaBiocontrol } from '../../modules/agri-scale/trichoderma-biocontrol';

describe('calculateTrichodermaBiocontrol', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateTrichodermaBiocontrol(2).netPayable).toBe(0);
    const billed = calculateTrichodermaBiocontrol(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(950.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateTrichodermaBiocontrol(-5)).toThrow('cards');
  });
});
