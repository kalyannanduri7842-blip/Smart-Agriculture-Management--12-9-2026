export interface GlobalgapAuditFeeBill {
  blocksAudited: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates audit inspection charges per block past 1 base block.
 */
export function calculateGlobalgapAuditFee(units: number, customRate = 4500): GlobalgapAuditFeeBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('blocksAudited and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 1).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    blocksAudited: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
