export interface ColdchainComplianceKpi {
  compliantTrips: number;
  totalReeferTrips: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks reefer trips maintaining unbroken cold-chain logs.
 */
export function computeColdchainCompliance(compliantTrips: number, totalReeferTrips: number): ColdchainComplianceKpi {
  if (compliantTrips < 0 || totalReeferTrips <= 0) {
    throw new Error('compliantTrips must be non-negative and totalReeferTrips strictly positive');
  }
  const ratePct = Number(((compliantTrips / totalReeferTrips) * 100).toFixed(2));
  return {
    compliantTrips,
    totalReeferTrips,
    ratePct,
    meetsTarget: ratePct >= 96,
  };
}
