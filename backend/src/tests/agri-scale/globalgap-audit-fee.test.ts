import { calculateGlobalgapAuditFee } from '../../modules/agri-scale/globalgap-audit-fee';

describe('calculateGlobalgapAuditFee', () => {
  it('waives allowance up to 1 and calculates billable overage', () => {
    expect(calculateGlobalgapAuditFee(1).netPayable).toBe(0);
    const billed = calculateGlobalgapAuditFee(11);
    expect(billed.billableUnits).toBe(10);
    expect(billed.netPayable).toBe(53100.0);
  });

  it('guards against negative inputs', () => {
    expect(() => calculateGlobalgapAuditFee(-5)).toThrow('blocksAudited');
  });
});
