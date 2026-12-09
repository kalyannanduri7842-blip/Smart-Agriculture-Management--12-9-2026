import { sizeSolarIrrigationPump } from '../../modules/agri-ops/solar-pump-sizing';

describe('sizeSolarIrrigationPump', () => {
  it('computes hydraulic kWh demand and recommended solar PV kWp rating', () => {
    const res = sizeSolarIrrigationPump(100, 40, 5.5);
    expect(res.hydraulicEnergyKwh).toBe(10.9);
    expect(res.recommendedPvKwPeak).toBe(4.13);
  });
});
