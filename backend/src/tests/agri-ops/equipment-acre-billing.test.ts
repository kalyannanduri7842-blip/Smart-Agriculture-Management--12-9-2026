import { computeMachineryAcreBill } from '../../modules/agri-ops/equipment-acre-billing';

describe('computeMachineryAcreBill', () => {
  it('enforces 3-acre minimum floor and credits farmer-supplied diesel', () => {
    expect(computeMachineryAcreBill(2, 1800, 500)).toEqual({
      billedAcres: 3,
      grossChargeInr: 5400,
      netPayableInr: 4900,
    });
  });
});
