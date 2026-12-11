export interface TraceabilityQrRateKpi {
  qrTaggedCrates: number;
  totalCrates: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures consumer produce crates carrying scannable trace QR.
 */
export function computeTraceabilityQrRate(qrTaggedCrates: number, totalCrates: number): TraceabilityQrRateKpi {
  if (qrTaggedCrates < 0 || totalCrates <= 0) {
    throw new Error('qrTaggedCrates must be non-negative and totalCrates strictly positive');
  }
  const ratePct = Number(((qrTaggedCrates / totalCrates) * 100).toFixed(2));
  return {
    qrTaggedCrates,
    totalCrates,
    ratePct,
    meetsTarget: ratePct >= 95,
  };
}
