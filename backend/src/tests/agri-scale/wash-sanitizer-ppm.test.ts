import { verifyWashSanitizerPpm } from '../../modules/agri-scale/wash-sanitizer-ppm';

describe('verifyWashSanitizerPpm', () => {
  it('blocks clearance when mandatory checks fail and permits explicit override', () => {
    const failed = verifyWashSanitizerPpm({ sanitizerPpmInRange: false, turbidityAcceptable: true });
    expect(failed.cleared).toBe(false);
    expect(failed.blockers).toEqual(['SANITIZER_OUT_OF_RANGE']);

    expect(verifyWashSanitizerPpm({ sanitizerPpmInRange: true, turbidityAcceptable: true })).toEqual({ cleared: true, blockers: [] });
    expect(verifyWashSanitizerPpm({ sanitizerPpmInRange: false, turbidityAcceptable: false, overrideAuthorized: true }).cleared).toBe(true);
  });
});
