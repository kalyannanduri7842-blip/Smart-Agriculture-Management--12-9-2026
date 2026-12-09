import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CalendarCheck2, Tractor } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function EquipmentPortalPage() {
  const qc = useQueryClient();
  const { data: eqData } = useQuery({ queryKey: ['eq-mgr'], queryFn: async () => (await api.get('/equipment/overview')).data.data });

  const statusMut = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => api.patch(`/equipment/bookings/${id}`, { status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['eq-mgr'] }),
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Equipment Rental Fleet Manager</h1>
          <p className="text-sm text-slate-400">Approve overlap-free tractor &amp; drone bookings, manage operator utilization &amp; complete rentals.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Tractor className="h-5 w-5 text-emerald-400" /> Machinery Fleet</h2>
            <div className="space-y-2">
              {(eqData?.equipment || []).map((e: { _id: string; equipmentCode: string; name: string; dailyRate: number; status: string }) => (
                <div key={e._id} className="flex justify-between rounded-xl bg-slate-950 p-3">
                  <div><div className="font-bold text-white">{e.name}</div><div className="text-slate-400">{e.equipmentCode} • ₹{e.dailyRate}/day</div></div>
                  <span className="font-semibold text-emerald-300">{e.status}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><CalendarCheck2 className="h-5 w-5 text-amber-400" /> Rental Booking Queue ({eqData?.bookings?.length || 0})</h2>
            <div className="space-y-2">
              {(eqData?.bookings || []).map((b: { _id: string; startDate: string; endDate: string; totalRentAmount: number; status: string; equipmentId?: { name?: string }; farmerId?: { fullName?: string } }) => (
                <div key={b._id} className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div className="flex justify-between font-bold text-white">
                    <span>{b.equipmentId?.name} — {b.farmerId?.fullName}</span>
                    <span className="text-amber-300">{b.status}</span>
                  </div>
                  <div className="mt-1 text-slate-400">{b.startDate} to {b.endDate} • ₹{b.totalRentAmount.toLocaleString()}</div>
                  <div className="mt-2 flex gap-2">
                    {b.status === 'REQUESTED' && <button onClick={() => statusMut.mutate({ id: b._id, status: 'APPROVED' })} className="rounded bg-emerald-600 px-3 py-1 font-semibold text-white">Approve</button>}
                    {b.status === 'APPROVED' && <button onClick={() => statusMut.mutate({ id: b._id, status: 'COMPLETED' })} className="rounded bg-sky-600 px-3 py-1 font-semibold text-white">Complete Rental</button>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
