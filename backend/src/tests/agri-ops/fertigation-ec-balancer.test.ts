import { balanceHydroponicSolution } from '../../modules/agri-ops/fertigation-ec-balancer';

describe('balanceHydroponicSolution', () => {
  it('triggers nutrient boost on low EC and acid dosing on alkaline pH', () => {
    expect(balanceHydroponicSolution(1.3, 1.8, 6.7)).toEqual({
      ecAction: 'ADD_NUTRIENT_AB',
      phAction: 'DOSE_PH_DOWN',
    });
  });
});
