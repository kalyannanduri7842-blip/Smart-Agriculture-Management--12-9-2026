import { calculateWarehouseReceiptLoan } from '../../modules/agri-scale/warehouse-receipt-loan';

describe('calculateWarehouseReceiptLoan', () => {
  it('waives allowance up to 0 and calculates billable overage', () => {
    expect(calculateWarehouseReceiptLoan(0).netPayable).toBe(0);
    const billed = calculateWarehouseReceiptLoan(10);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(5310.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateWarehouseReceiptLoan(-5)).toThrow('pledgeLots');
  });
});
