import { evaluateGreenhouseVpd } from '../../modules/agri-ops/vpd-climate-classifier';

describe('evaluateGreenhouseVpd', () => {
  it('classifies fungal humidity risk vs optimal greenhouse VPD band', () => {
    expect(evaluateGreenhouseVpd(24, 92).band).toBe('TOO_HUMID_FUNGAL_RISK');
    expect(evaluateGreenhouseVpd(24, 68).band).toBe('OPTIMAL_GROWTH');
    expect(evaluateGreenhouseVpd(35, 35).band).toBe('HIGH_TRANSPIRATION_STRESS');
  });
});
