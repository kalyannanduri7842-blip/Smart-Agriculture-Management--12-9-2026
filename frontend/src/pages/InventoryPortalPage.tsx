import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Boxes, ShoppingBag, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function InventoryPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [productId, setProductId] = useState('');
  const [supplierId, setSupplierId] = useState('');
  const [quantity, setQuantity] = useState(50);

  const { data: invData } = useQuery({ queryKey: ['agri-inv'], queryFn: async () => (await api.get('/inventory/overview')).data.data });

  useEffect(() => {
    if (!productId && invData?.products?.length > 0) setProductId(invData.products[0]._id);
    if (!supplierId && invData?.suppliers?.length > 0) setSupplierId(invData.suppliers[0]._id);
  }, [invData, productId, supplierId]);

  const poMut = useMutation({
    mutationFn: () => api.post('/inventory/po', { productId, supplierId, quantity }),
    onSuccess: (r) => {
      setMsg(`Created PO ${r.data.data.poNumber}`);
      qc.invalidateQueries({ queryKey: ['agri-inv'] });
    },
  });

  const recMut = useMutation({
    mutationFn: (id: string) => api.post(`/inventory/po/${id}/receive`, {}),
    onSuccess: () => {
      setMsg('Purchase order stock received atomically.');
      qc.invalidateQueries({ queryKey: ['agri-inv'] });
    },
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Seeds, Fertilizer &amp; Pesticide Warehouse</h1>
            <p className="text-sm text-slate-400">Regulated agri-input stock tracking, supplier POs, GRN receipts &amp; zero-negative balance enforcement.</p>
          </div>
          {msg && <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200">{msg}</div>}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><ShoppingBag className="h-5 w-5 text-emerald-400" /> Issue Supplier PO</h2>
            <form onSubmit={(e) => { e.preventDefault(); poMut.mutate(); }} className="space-y-3 text-xs">
              <select value={productId} onChange={(e) => setProductId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(invData?.products || []).map((p: { _id: string; sku: string; name: string; unitPrice: number }) => (
                  <option key={p._id} value={p._id}>{p.sku} — {p.name} (₹{p.unitPrice})</option>
                ))}
              </select>
              <select value={supplierId} onChange={(e) => setSupplierId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(invData?.suppliers || []).map((s: { _id: string; name: string }) => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
              <input type="number" min={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <button type="submit" className="w-full rounded-lg bg-leaf-600 py-2 font-semibold text-white hover:bg-leaf-500">Issue Input Purchase Order</button>
            </form>
          </section>

          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Truck className="h-5 w-5 text-amber-400" /> Open Purchase Orders</h2>
            <div className="space-y-2">
              {(invData?.purchaseOrders || []).map((po: { _id: string; poNumber: string; quantity: number; totalCost: number; status: string; productId?: { name?: string } }) => (
                <div key={po._id} className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
                  <div>
                    <div className="font-bold text-white">{po.poNumber} • {po.productId?.name} ({po.quantity})</div>
                    <div className="text-slate-400">₹{po.totalCost.toLocaleString()} • {po.status}</div>
                  </div>
                  {po.status === 'ISSUED' && <button onClick={() => recMut.mutate(po._id)} className="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white">Receive Stock</button>}
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Boxes className="h-5 w-5 text-sky-400" /> Warehouse Stock &amp; Regulated Labels</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {(invData?.inventory || []).map((inv: { _id: string; availableQty: number; productId?: { name?: string; sku?: string; category?: string; regulatedProduct?: boolean; unit?: string } }) => (
              <div key={inv._id} className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                <div className="font-bold text-white">{inv.productId?.name}</div>
                <div className="text-slate-400">{inv.productId?.sku} • {inv.productId?.category}</div>
                <div className="mt-2 font-semibold text-emerald-300">In Stock: {inv.availableQty} {inv.productId?.unit}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
