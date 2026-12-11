import { calculateENamAssayingFee } from '../../modules/agri-scale/e-nam-assaying-fee';

describe('calculateENamAssayingFee', () => {
  it('waives allowance up to 2 and calculates billable overage', () => {
    expect(calculateENamAssayingFee(2).netPayable).toBe(0);
    const billed = calculateENamAssayingFee(12);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(1416.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateENamAssayingFee(-5)).toThrow('lotsAssayed');
  });
});
