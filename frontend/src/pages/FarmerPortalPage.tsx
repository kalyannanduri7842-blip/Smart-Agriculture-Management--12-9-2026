import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BrainCircuit, Cpu, Landmark, Leaf, Sprout, Tractor, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function FarmerPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');

  // Farm & AI forms
  const [farmName, setFarmName] = useState('');
  const [district, setDistrict] = useState('Nizamabad');
  const [areaAcres, setAreaAcres] = useState(4);
  const [selectedFarmId, setSelectedFarmId] = useState('');
  const [ph, setPh] = useState(6.5);
  const [nitrogen, setNitrogen] = useState(85);
  const [phosphorus, setPhosphorus] = useState(45);
  const [potassium, setPotassium] = useState(42);
  const [rainfall, setRainfall] = useState(210);
  const [temperature, setTemperature] = useState(26);

  // Leaf Disease form
  const [leafCrop, setLeafCrop] = useState('RICE');
  const [leafFile, setLeafFile] = useState('leaf_spot_sample.jpg');

  // Marketplace Listing form
  const [listCrop, setListCrop] = useState('RICE');
  const [listQty, setListQty] = useState(25);
  const [listPrice, setListPrice] = useState(3200);

  // Equipment rental form
  const [eqId, setEqId] = useState('');
  const [startDate, setStartDate] = useState('2026-12-20');
  const [endDate, setEndDate] = useState('2026-12-21');

  const { data: farmsData } = useQuery({ queryKey: ['my-farms'], queryFn: async () => (await api.get('/farms')).data.data });
  const { data: iotData } = useQuery({ queryKey: ['my-iot'], queryFn: async () => (await api.get('/iot/overview')).data.data });
  const { data: eqData } = useQuery({ queryKey: ['eq-overview'], queryFn: async () => (await api.get('/equipment/overview')).data.data });
  const { data: finData } = useQuery({ queryKey: ['my-finance'], queryFn: async () => (await api.get('/finance/overview')).data.data });
  const { data: notifications = [] } = useQuery({ queryKey: ['notifications'], queryFn: async () => (await api.get('/notifications')).data.data });

  useEffect(() => {
    if (!selectedFarmId && farmsData?.farms?.length > 0) setSelectedFarmId(farmsData.farms[0]._id);
    if (!eqId && eqData?.equipment?.length > 0) setEqId(eqData.equipment[0]._id);
  }, [farmsData, eqData, selectedFarmId, eqId]);

  const addFarmMut = useMutation({
    mutationFn: () => api.post('/farms', { name: farmName, district, areaAcres }),
    onSuccess: () => {
      setFarmName('');
      setMsg('Farm & plot registered cleanly.');
      qc.invalidateQueries({ queryKey: ['my-farms'] });
    },
  });

  const aiMut = useMutation({
    mutationFn: () => api.post('/ai/recommend-crop', { farmId: selectedFarmId, ph, nitrogen, phosphorus, potassium, rainfall, temperature, humidity: 75 }),
    onSuccess: (r) => {
      const top = r.data.data.recommendation.candidates[0];
      setMsg(`AI Recommendation: ${top.crop} (${Math.round(top.suitabilityScore * 100)}% fit) — Advisory only`);
      qc.invalidateQueries({ queryKey: ['my-farms'] });
    },
  });

  const diseaseMut = useMutation({
    mutationFn: () => api.post('/ai/disease-screen', { cropType: leafCrop, imageFilename: leafFile }),
    onSuccess: (r) => {
      setMsg(`Leaf Screen: ${r.data.data.predictedClass} (${Math.round(r.data.data.confidence * 100)}%)`);
      qc.invalidateQueries({ queryKey: ['my-farms'] });
    },
    onError: (e: unknown) => setMsg((e as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Leaf analysis error'),
  });

  const simIotMut = useMutation({
    mutationFn: () => api.post('/iot/telemetry', { deviceId: 'ESP32-SOIL-101', moisturePct: 22, temperatureC: 32, humidityPct: 55, readingTimestamp: new Date().toISOString(), isSimulated: true }),
    onSuccess: () => {
      setMsg('Simulated IoT telemetry ingested (22% moisture triggers alert cleanly).');
      qc.invalidateQueries({ queryKey: ['my-iot'] });
      qc.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const bookEqMut = useMutation({
    mutationFn: () => api.post('/equipment/book', { equipmentId: eqId, farmId: selectedFarmId, startDate, endDate }),
    onSuccess: () => {
      setMsg('Equipment rental request submitted.');
      qc.invalidateQueries({ queryKey: ['eq-overview'] });
    },
    onError: (e: unknown) => setMsg((e as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Booking overlap blocked'),
  });

  const listCropMut = useMutation({
    mutationFn: () => api.post('/marketplace/listings', { cropName: listCrop, variety: 'Farmer Direct Lot', availableQtyQtl: listQty, pricePerQtl: listPrice, pickupLocation: district }),
    onSuccess: () => setMsg('Harvest listed on Buyer Marketplace.'),
  });

  const totalIncome = (finData?.incomes || []).reduce((s: number, i: { amount: number }) => s + i.amount, 0);
  const totalExp = (finData?.expenses || []).reduce((s: number, e: { amount: number }) => s + e.amount, 0);
  const unread = notifications.filter((n: { isRead: boolean }) => !n.isRead).length;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar unreadCount={unread} />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Farmer Smart Operations Portal</h1>
            <p className="text-sm text-slate-400">Private farmer-isolated farms, NPK AI advisory, IoT soil sensors, tractor booking, marketplace &amp; schemes.</p>
          </div>
          {msg && <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200">{msg}</div>}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <Sprout className="h-5 w-5 text-emerald-400" /> My Farms ({farmsData?.farms?.length || 0}) &amp; Register Land
            </h2>
            <div className="mb-4 grid gap-2 sm:grid-cols-2 text-xs">
              {(farmsData?.farms || []).map((f: { _id: string; name: string; district: string; areaAcres: number; areaHectares: number }) => (
                <div key={f._id} className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div className="font-bold text-white">{f.name}</div>
                  <div className="text-slate-400">{f.district} • {f.areaAcres} Acres ({f.areaHectares} Ha)</div>
                </div>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); addFarmMut.mutate(); }} className="grid grid-cols-3 gap-2 border-t border-slate-800 pt-3 text-xs">
              <input required placeholder="Farm Name" value={farmName} onChange={(e) => setFarmName(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <input required placeholder="District" value={district} onChange={(e) => setDistrict(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <input type="number" step="0.5" required value={areaAcres} onChange={(e) => setAreaAcres(Number(e.target.value))} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" placeholder="Acres" />
              <button type="submit" className="col-span-3 rounded-lg bg-leaf-600 py-2 font-semibold text-white hover:bg-leaf-500">+ Register Farm &amp; Plot</button>
            </form>
          </section>

          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
              <BrainCircuit className="h-5 w-5 text-emerald-400" /> AI Soil NPK Crop Recommender &amp; Leaf Screening
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); aiMut.mutate(); }} className="grid grid-cols-3 gap-2 text-xs">
              <select value={selectedFarmId} onChange={(e) => setSelectedFarmId(e.target.value)} className="col-span-3 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(farmsData?.farms || []).map((f: { _id: string; name: string }) => <option key={f._id} value={f._id}>{f.name}</option>)}
              </select>
              <div><label className="text-[10px] text-slate-400">N (kg/ha)</label><input type="number" value={nitrogen} onChange={(e) => setNitrogen(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
              <div><label className="text-[10px] text-slate-400">P (kg/ha)</label><input type="number" value={phosphorus} onChange={(e) => setPhosphorus(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
              <div><label className="text-[10px] text-slate-400">K (kg/ha)</label><input type="number" value={potassium} onChange={(e) => setPotassium(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
              <div><label className="text-[10px] text-slate-400">Soil pH</label><input type="number" step="0.1" value={ph} onChange={(e) => setPh(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
              <div><label className="text-[10px] text-slate-400">Rain (mm)</label><input type="number" value={rainfall} onChange={(e) => setRainfall(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
              <div><label className="text-[10px] text-slate-400">Temp (C)</label><input type="number" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
              <button disabled={!selectedFarmId} type="submit" className="col-span-3 rounded-lg bg-emerald-600 py-2 font-semibold text-white hover:bg-emerald-500">Run AI Crop Analysis</button>
            </form>

            <form onSubmit={(e) => { e.preventDefault(); diseaseMut.mutate(); }} className="mt-3 flex gap-2 border-t border-slate-800 pt-3 text-xs">
              <select value={leafCrop} onChange={(e) => setLeafCrop(e.target.value)} className="rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white">
                <option value="RICE">RICE</option><option value="TOMATO">TOMATO</option><option value="CHILLI">CHILLI</option>
              </select>
              <input value={leafFile} onChange={(e) => setLeafFile(e.target.value)} className="flex-1 rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" />
              <button type="submit" className="rounded bg-amber-600 px-3 py-1.5 font-semibold text-white"><Leaf className="inline h-3.5 w-3.5 mr-1" />Screen Leaf</button>
            </form>
          </section>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-white"><Cpu className="h-4 w-4 text-sky-400" /> IoT Soil Telemetry (Sim Mode)</h2>
              <button onClick={() => simIotMut.mutate()} className="rounded bg-sky-600 px-2.5 py-1 font-semibold text-white">Simulate Reading</button>
            </div>
            {(iotData?.readings || []).slice(0, 4).map((r: { _id: string; deviceId: string; moisturePct: number; temperatureC: number; isSimulated: boolean }) => (
              <div key={r._id} className="mb-2 flex justify-between rounded-lg bg-slate-950 px-3 py-2">
                <span className="text-slate-200">{r.deviceId} {r.isSimulated ? '(Sim)' : ''}</span>
                <span className={r.moisturePct < 28 ? 'font-bold text-rose-400' : 'text-emerald-300'}>{r.moisturePct}% • {r.temperatureC}°C</span>
              </div>
            ))}
          </section>

          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><Tractor className="h-4 w-4 text-amber-400" /> Book Equipment Rental</h2>
            <form onSubmit={(e) => { e.preventDefault(); bookEqMut.mutate(); }} className="space-y-2">
              <select value={eqId} onChange={(e) => setEqId(e.target.value)} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white">
                {(eqData?.equipment || []).map((eq: { _id: string; name: string; dailyRate: number }) => (
                  <option key={eq._id} value={eq._id}>{eq.name} (₹{eq.dailyRate}/d)</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" />
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" />
              </div>
              <button disabled={!selectedFarmId} type="submit" className="w-full rounded bg-amber-600 py-1.5 font-semibold text-white">Reserve Dates</button>
            </form>
          </section>

          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><Wallet className="h-4 w-4 text-emerald-400" /> Farm P&amp;L &amp; Sell Harvest</h2>
            <div className="mb-3 grid grid-cols-3 gap-2 rounded-lg bg-slate-950 p-2 text-center">
              <div><div className="text-slate-400">Income</div><div className="font-bold text-emerald-300">₹{totalIncome.toLocaleString()}</div></div>
              <div><div className="text-slate-400">Expenses</div><div className="font-bold text-rose-300">₹{totalExp.toLocaleString()}</div></div>
              <div><div className="text-slate-400">Net</div><div className="font-bold text-white">₹{(totalIncome - totalExp).toLocaleString()}</div></div>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); listCropMut.mutate(); }} className="grid grid-cols-3 gap-2">
              <input value={listCrop} onChange={(e) => setListCrop(e.target.value)} className="rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" />
              <input type="number" value={listQty} onChange={(e) => setListQty(Number(e.target.value))} className="rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" placeholder="Qtl" />
              <input type="number" value={listPrice} onChange={(e) => setListPrice(Number(e.target.value))} className="rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" placeholder="₹/Qtl" />
              <button type="submit" className="col-span-3 rounded bg-leaf-600 py-1.5 font-semibold text-white">Publish Crop Lot to Marketplace</button>
            </form>
          </section>
        </div>

        <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><Landmark className="h-4 w-4 text-emerald-400" /> Government Scheme References (Verify Eligibility Officially)</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {(finData?.schemes || []).map((s: { _id: string; schemeCode: string; title: string; eligibilitySummary: string; officialSourceUrl: string; requiresVerificationNotice: string }) => (
              <div key={s._id} className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                <div className="font-bold text-white">{s.schemeCode} — {s.title}</div>
                <div className="mt-1 text-slate-300">{s.eligibilitySummary}</div>
                <div className="mt-1 text-[11px] text-amber-300/80">{s.requiresVerificationNotice} ({s.officialSourceUrl})</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
