/**
 * Computes custom-hiring farm machinery bill with 3-acre mobilization minimum and farmer fuel credit.
 */
export function computeMachineryAcreBill(
  acresCovered: number,
  ratePerAcreInr: number,
  farmerSuppliedFuelInr = 0
): { billedAcres: number; grossChargeInr: number; netPayableInr: number } {
  if (acresCovered <= 0 || ratePerAcreInr <= 0 || farmerSuppliedFuelInr < 0) {
    throw new Error('Invalid machinery acreage inputs');
  }
  const billedAcres = Math.max(3, acresCovered);
  const grossChargeInr = Math.round(billedAcres * ratePerAcreInr);
  const netPayableInr = Math.max(0, grossChargeInr - farmerSuppliedFuelInr);
  return { billedAcres, grossChargeInr, netPayableInr };
}
