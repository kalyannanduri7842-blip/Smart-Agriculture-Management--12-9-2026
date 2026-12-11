export interface SeedGerminationRateKpi {
  emergedPlants: number;
  seedsSown: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures sprouted seedlings relative to seeds sown per acre.
 */
export function computeSeedGerminationRate(emergedPlants: number, seedsSown: number): SeedGerminationRateKpi {
  if (emergedPlants < 0 || seedsSown <= 0) {
    throw new Error('emergedPlants must be non-negative and seedsSown strictly positive');
  }
  const ratePct = Number(((emergedPlants / seedsSown) * 100).toFixed(2));
  return {
    emergedPlants,
    seedsSown,
    ratePct,
    meetsTarget: ratePct >= 88,
  };
}
