export interface FpoMemberRetentionKpi {
  activeFarmers: number;
  enrolledFarmers: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks registered farmers transacting across consecutive Kharif/Rabi.
 */
export function computeFpoMemberRetention(activeFarmers: number, enrolledFarmers: number): FpoMemberRetentionKpi {
  if (activeFarmers < 0 || enrolledFarmers <= 0) {
    throw new Error('activeFarmers must be non-negative and enrolledFarmers strictly positive');
  }
  const ratePct = Number(((activeFarmers / enrolledFarmers) * 100).toFixed(2));
  return {
    activeFarmers,
    enrolledFarmers,
    ratePct,
    meetsTarget: ratePct >= 82,
  };
}
