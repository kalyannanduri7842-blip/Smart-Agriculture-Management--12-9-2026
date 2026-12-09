import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ClipboardCheck, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function WorkerPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [workerId, setWorkerId] = useState('');
  const [farmId, setFarmId] = useState('');
  const [status, setStatus] = useState('PRESENT');

  const { data: wfData } = useQuery({ queryKey: ['worker-wf'], queryFn: async () => (await api.get('/workforce/overview')).data.data });
  const { data: farmsData } = useQuery({ queryKey: ['worker-farms'], queryFn: async () => (await api.get('/farms')).data.data });

  useEffect(() => {
    if (!workerId && wfData?.workers?.length > 0) setWorkerId(wfData.workers[0]._id);
    if (!farmId && farmsData?.farms?.length > 0) setFarmId(farmsData.farms[0]._id);
  }, [wfData, farmsData, workerId, farmId]);

  const attMut = useMutation({
    mutationFn: () => api.post('/workforce/attendance', { workerId, farmId, status, taskTitle: 'Field irrigation & harvest check' }),
    onSuccess: (r) => {
      setMsg(`Attendance logged • Earned: ₹${r.data.data.wageEarned}`);
      qc.invalidateQueries({ queryKey: ['worker-wf'] });
    },
  });

  const delMut = useMutation({
    mutationFn: (id: string) => api.patch(`/deliveries/${id}/confirm`),
    onSuccess: () => {
      setMsg('Delivery confirmed cleanly.');
      qc.invalidateQueries({ queryKey: ['worker-wf'] });
    },
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Field Worker &amp; Delivery Operations</h1>
            <p className="text-sm text-slate-400">Daily field check-in attendance, farm task execution &amp; marketplace harvest deliveries.</p>
          </div>
          {msg && <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200">{msg}</div>}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><ClipboardCheck className="h-5 w-5 text-emerald-400" /> Field Check-In &amp; Wage Log</h2>
            <form onSubmit={(e) => { e.preventDefault(); attMut.mutate(); }} className="space-y-3">
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                <option value="PRESENT">PRESENT</option><option value="HALF_DAY">HALF_DAY</option><option value="OVERTIME">OVERTIME</option>
              </select>
              <button disabled={!workerId || !farmId} type="submit" className="w-full rounded-lg bg-leaf-600 py-2 font-semibold text-white">Check In Today</button>
            </form>
            <div className="mt-4 space-y-2">
              {(wfData?.attendance || []).slice(0, 5).map((a: { _id: string; date: string; status: string; wageEarned: number }) => (
                <div key={a._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2">
                  <span className="text-slate-200">{a.date} • {a.status}</span>
                  <span className="font-semibold text-emerald-300">₹{a.wageEarned}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Truck className="h-5 w-5 text-amber-400" /> Crop Dispatch &amp; Deliveries ({wfData?.deliveries?.length || 0})</h2>
            <div className="space-y-2">
              {(wfData?.deliveries || []).map((d: { _id: string; pickupLocation: string; dropLocation: string; status: string; orderId?: { orderNumber?: string } }) => (
                <div key={d._id} className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
                  <div>
                    <div className="font-bold text-white">{d.orderId?.orderNumber} • {d.pickupLocation} → {d.dropLocation}</div>
                    <div className="text-slate-400">Status: {d.status}</div>
                  </div>
                  {d.status !== 'DELIVERED' && <button onClick={() => delMut.mutate(d._id)} className="rounded bg-emerald-600 px-3 py-1.5 font-semibold text-white">Confirm Drop</button>}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
