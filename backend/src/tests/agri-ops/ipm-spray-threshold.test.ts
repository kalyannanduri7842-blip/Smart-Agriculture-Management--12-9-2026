import { evaluateIpmTrapAction } from '../../modules/agri-ops/ipm-spray-threshold';

describe('evaluateIpmTrapAction', () => {
  it('escalates from passive monitoring to biocontrol and targeted spray across ETL', () => {
    expect(evaluateIpmTrapAction(3).action).toBe('MONITOR_ONLY');
    expect(evaluateIpmTrapAction(6).action).toBe('RELEASE_TRICHOGRAMMA');
    expect(evaluateIpmTrapAction(12).action).toBe('TARGETED_SPRAY');
  });
});
