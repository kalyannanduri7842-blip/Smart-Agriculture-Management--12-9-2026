import { allocateSeedMultiplication } from '../../modules/agri-scale/seed-multiplication';

describe('allocateSeedMultiplication', () => {
  it('allocates 74%/16% and residual cleanly with penny-exact sum', () => {
    expect(allocateSeedMultiplication(1000)).toEqual({
      seedGrowerBonusInr: 740.0,
      gradingTreatingInr: 160.0,
      icarBreederRoyaltyInr: 100.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateSeedMultiplication(-1)).toThrow('grossAmount');
  });
});
