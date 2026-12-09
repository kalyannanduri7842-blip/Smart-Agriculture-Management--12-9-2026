import { evaluateLivestockThi } from '../../modules/agri-ops/dairy-thi-trigger';

describe('evaluateLivestockThi', () => {
  it('triggers dairy cooling fans once barn THI crosses 72 threshold', () => {
    expect(evaluateLivestockThi(20, 50).activateCooling).toBe(false);
    expect(evaluateLivestockThi(30, 65)).toEqual({ thi: 80.5, activateCooling: true, stressBand: 'SEVERE_STRESS' });
  });
});
