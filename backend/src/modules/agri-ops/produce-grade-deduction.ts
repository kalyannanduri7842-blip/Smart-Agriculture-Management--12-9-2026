/**
 * Applies mandi procurement weighbridge moisture & foreign-matter dockage above 12% FAQ moisture.
 */
export function computeNetPayableGrainKg(
  grossWeightKg: number,
  measuredMoisturePct: number,
  foreignMatterPct: number,
  faqMoistureLimitPct = 12
): { netPayableKg: number; moistureDockageKg: number; fmDockageKg: number } {
  if (grossWeightKg <= 0 || measuredMoisturePct < 0 || foreignMatterPct < 0) {
    throw new Error('Invalid grain weighbridge inputs');
  }
  const excessMoisture = Math.max(0, measuredMoisturePct - faqMoistureLimitPct);
  const moistureDockageKg = Number(((grossWeightKg * excessMoisture) / 100).toFixed(2));
  const fmDockageKg = Number(((grossWeightKg * foreignMatterPct) / 100).toFixed(2));
  const netPayableKg = Number(Math.max(0, grossWeightKg - moistureDockageKg - fmDockageKg).toFixed(2));
  return { netPayableKg, moistureDockageKg, fmDockageKg };
}
