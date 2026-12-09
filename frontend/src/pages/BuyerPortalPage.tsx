import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckCircle, CreditCard, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function BuyerPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [qty, setQty] = useState<Record<string, number>>({});

  const { data: mkData } = useQuery({ queryKey: ['buyer-market'], queryFn: async () => (await api.get('/marketplace/overview')).data.data });

  const orderMut = useMutation({
    mutationFn: ({ listingId, quantityQtl }: { listingId: string; quantityQtl: number }) =>
      api.post('/marketplace/orders', { listingId, quantityQtl, dropLocation: 'Hyderabad Central Mandi' }),
    onSuccess: (r) => {
      setMsg(`Order ${r.data.data.order.orderNumber} placed — verify payment below.`);
      qc.invalidateQueries({ queryKey: ['buyer-market'] });
    },
    onError: (e: unknown) => setMsg((e as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Order error'),
  });

  const payMut = useMutation({
    mutationFn: ({ paymentId, simulateFailure }: { paymentId: string; simulateFailure?: boolean }) =>
      api.post('/payments/verify', { paymentId, simulateFailure }),
    onSuccess: (r) => {
      setMsg(`Payment verified cleanly: ${r.data.data.payment.status}`);
      qc.invalidateQueries({ queryKey: ['buyer-market'] });
    },
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Buyer &amp; Trader Agricultural Marketplace</h1>
            <p className="text-sm text-slate-400">Purchase verified crop harvests direct from farmers with Razorpay HMAC payment verification.</p>
          </div>
          {msg && <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200">{msg}</div>}
        </div>

        <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><ShoppingCart className="h-5 w-5 text-emerald-400" /> Verified Crop Listings ({mkData?.listings?.length || 0})</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {(mkData?.listings || []).map((l: { _id: string; cropName: string; variety: string; availableQtyQtl: number; pricePerQtl: number; pickupLocation: string; farmerId?: { fullName?: string } }) => (
              <div key={l._id} className="rounded-xl border border-slate-800 bg-slate-950 p-4">
                <div className="flex justify-between font-bold text-white">
                  <span>{l.cropName} ({l.variety})</span>
                  <span className="text-emerald-300">₹{l.pricePerQtl}/Qtl</span>
                </div>
                <div className="mt-1 text-slate-400">{l.farmerId?.fullName} • {l.pickupLocation} • {l.availableQtyQtl} Qtl left</div>
                <div className="mt-3 flex gap-2">
                  <input type="number" min={1} max={l.availableQtyQtl} value={qty[l._id] ?? 5} onChange={(e) => setQty({ ...qty, [l._id]: Number(e.target.value) })} className="w-20 rounded border border-slate-700 bg-slate-900 px-2 py-1.5 text-white" />
                  <button onClick={() => orderMut.mutate({ listingId: l._id, quantityQtl: qty[l._id] ?? 5 })} className="flex-1 rounded bg-leaf-600 py-1.5 font-semibold text-white hover:bg-leaf-500">Order Lot</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><CreditCard className="h-5 w-5 text-amber-400" /> Orders &amp; Payment Verification ({mkData?.payments?.length || 0})</h2>
          <div className="space-y-2">
            {(mkData?.payments || []).map((p: { _id: string; providerOrderId: string; amount: number; status: string; provider: string }) => (
              <div key={p._id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950 p-3">
                <div>
                  <div className="font-bold text-white">{p.providerOrderId} • ₹{p.amount.toLocaleString()}</div>
                  <div className="text-slate-400">{p.provider} • Status: {p.status}</div>
                </div>
                {p.status !== 'PAID' ? (
                  <div className="flex gap-2">
                    <button onClick={() => payMut.mutate({ paymentId: p._id })} className="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white">Pay Now</button>
                    <button onClick={() => payMut.mutate({ paymentId: p._id, simulateFailure: true })} className="rounded border border-rose-500/50 px-2 py-1.5 text-rose-300">Sim Fail</button>
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-1 font-semibold text-emerald-300">
                    <CheckCircle className="h-3.5 w-3.5" /> PAID
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
