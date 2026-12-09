import { estimatePreCoolingKwh } from '../../modules/agri-ops/coldroom-precool-load';

describe('estimatePreCoolingKwh', () => {
  it('computes electrical cooling demand adjusted by compressor COP', () => {
    expect(estimatePreCoolingKwh(2800, 32, 4, 2.8)).toBe(29.17);
  });
});
