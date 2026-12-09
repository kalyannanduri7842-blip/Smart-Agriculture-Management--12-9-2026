import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Microscope, Sprout } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function AgronomistPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [cropId, setCropId] = useState('');
  const [healthStatus, setHealthStatus] = useState('HEALTHY');
  const [advisoryNotes, setAdvisoryNotes] = useState('Recommend balanced micronutrient foliar spray after soil confirmation.');

  const { data: farmsData } = useQuery({ queryKey: ['agro-farms'], queryFn: async () => (await api.get('/farms')).data.data });

  useEffect(() => {
    if (!cropId && farmsData?.crops?.length > 0) setCropId(farmsData.crops[0]._id);
  }, [farmsData, cropId]);

  const advMut = useMutation({
    mutationFn: () => api.post('/agronomist/advisory', { cropId, healthStatus, advisoryNotes }),
    onSuccess: () => {
      setMsg('Agronomic inspection advisory published cleanly.');
      qc.invalidateQueries({ queryKey: ['agro-farms'] });
    },
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Agricultural Officer &amp; Agronomist Desk</h1>
            <p className="text-sm text-slate-400">Review farmer leaf disease screenings, soil NPK cards, and issue crop health advisories.</p>
          </div>
          {msg && <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200">{msg}</div>}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <Microscope className="h-5 w-5 text-emerald-400" /> Post Crop Advisory &amp; Inspection
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); advMut.mutate(); }} className="space-y-3 text-xs">
              <select value={cropId} onChange={(e) => setCropId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(farmsData?.crops || []).map((c: { _id: string; cropName: string; variety: string; stage: string }) => (
                  <option key={c._id} value={c._id}>{c.cropName} ({c.variety}) — {c.stage}</option>
                ))}
              </select>
              <select value={healthStatus} onChange={(e) => setHealthStatus(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                <option value="HEALTHY">HEALTHY</option>
                <option value="MONITOR">MONITOR</option>
                <option value="TREATMENT_REQUIRED">TREATMENT_REQUIRED</option>
              </select>
              <textarea required rows={3} value={advisoryNotes} onChange={(e) => setAdvisoryNotes(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <button disabled={!cropId} type="submit" className="w-full rounded-lg bg-leaf-600 py-2 font-semibold text-white hover:bg-leaf-500">Issue Agronomist Advisory</button>
            </form>
          </section>

          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <Sprout className="h-5 w-5 text-amber-400" /> Recent Disease Screens &amp; Advisories
            </h2>
            <div className="space-y-2">
              {(farmsData?.diseaseLogs || []).map((d: { _id: string; cropType: string; predictedClass: string; confidence: number; imageFilename: string }) => (
                <div key={d._id} className="rounded-xl bg-slate-950 p-3">
                  <div className="font-bold text-white">{d.cropType}: {d.predictedClass} ({Math.round(d.confidence * 100)}%)</div>
                  <div className="text-slate-400">Image: {d.imageFilename}</div>
                </div>
              ))}
              {(farmsData?.healthRecords || []).map((h: { _id: string; healthStatus: string; advisoryNotes: string; cropId?: { cropName?: string } }) => (
                <div key={h._id} className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div className="font-bold text-emerald-300">{h.cropId?.cropName} — {h.healthStatus}</div>
                  <div className="text-slate-300">{h.advisoryNotes}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
