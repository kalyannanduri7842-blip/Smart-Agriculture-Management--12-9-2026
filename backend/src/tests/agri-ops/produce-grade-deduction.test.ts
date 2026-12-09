import { computeNetPayableGrainKg } from '../../modules/agri-ops/produce-grade-deduction';

describe('computeNetPayableGrainKg', () => {
  it('deducts excess moisture above 12% FAQ plus foreign matter cleanly', () => {
    expect(computeNetPayableGrainKg(1000, 14.5, 1.5)).toEqual({
      netPayableKg: 960,
      moistureDockageKg: 25,
      fmDockageKg: 15,
    });
  });
});
