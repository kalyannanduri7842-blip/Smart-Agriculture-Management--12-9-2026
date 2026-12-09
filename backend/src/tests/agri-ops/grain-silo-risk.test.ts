import { assessSiloSpoilageRisk } from '../../modules/agri-ops/grain-silo-risk';

describe('assessSiloSpoilageRisk', () => {
  it('triggers drying or aeration when bin moisture or temperature rises', () => {
    expect(assessSiloSpoilageRisk(12.2, 22).riskLevel).toBe('SAFE');
    expect(assessSiloSpoilageRisk(14.5, 31)).toEqual({ riskLevel: 'CRITICAL_MYCOTOXIN_RISK', requireDryerRun: true });
  });
});
