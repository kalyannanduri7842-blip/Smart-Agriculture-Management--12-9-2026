import { allocatePoultryIntegration } from '../../modules/agri-scale/poultry-integration';

describe('allocatePoultryIntegration', () => {
  it('allocates 72%/18% and residual cleanly with penny-exact sum', () => {
    expect(allocatePoultryIntegration(1000)).toEqual({
      chickFeedInputInr: 720.0,
      growerRearingFeeInr: 180.0,
      vaccineBiosecurityInr: 100.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocatePoultryIntegration(-1)).toThrow('grossAmount');
  });
});
