import { allocateDirectD2cBoxSplit } from '../../modules/agri-scale/direct-d2c-box-split';

describe('allocateDirectD2cBoxSplit', () => {
  it('allocates 64%/14% and residual cleanly with penny-exact sum', () => {
    expect(allocateDirectD2cBoxSplit(1000)).toEqual({
      growerHarvestShareInr: 640.0,
      packhouseCostInr: 140.0,
      lastMileDeliveryInr: 220.0,
    });
  });

  it('rejects negative gross amount', () => {
    expect(() => allocateDirectD2cBoxSplit(-1)).toThrow('grossAmount');
  });
});
