import { useQuery } from '@tanstack/react-query';
import { BrainCircuit, CheckCircle2, CloudRain, Cpu, Landmark, Sprout, Tractor } from 'lucide-react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Navbar, ROLE_ROUTES } from '../components/Navbar';
import { api } from '../services/api';
import { setSession, UserRole } from '../store';

const DEMO_ACCOUNTS: Array<{ label: string; email: string; password: string; role: UserRole }> = [
  { label: 'Super Admin', email: 'superadmin@agricore.com', password: 'SuperAdmin@123', role: 'SUPER_ADMIN' },
  { label: 'FPO Org Admin', email: 'orgadmin@agricore.com', password: 'OrgAdmin@123', role: 'ORG_ADMIN' },
  { label: 'Farmer Portal', email: 'farmer@agricore.com', password: 'Farmer@123', role: 'FARMER' },
  { label: 'Agronomist', email: 'agronomist@agricore.com', password: 'Agronomist@123', role: 'AGRONOMIST' },
  { label: 'Inventory Mgr', email: 'inventory@agricore.com', password: 'Inventory@123', role: 'INVENTORY_MANAGER' },
  { label: 'Equipment Mgr', email: 'equipment@agricore.com', password: 'Equipment@123', role: 'EQUIPMENT_MANAGER' },
  { label: 'Buyer / Trader', email: 'buyer@agricore.com', password: 'Buyer@123', role: 'BUYER' },
  { label: 'Field Worker', email: 'worker@agricore.com', password: 'Worker@123', role: 'FIELD_WORKER' },
];

export function LandingLoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('farmer@agricore.com');
  const [password, setPassword] = useState('Farmer@123');
  const [fullName, setFullName] = useState('');
  const [district, setDistrict] = useState('Nizamabad');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data: catalog } = useQuery({
    queryKey: ['public-agri-catalog'],
    queryFn: async () => (await api.get('/catalog')).data.data,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register-farmer';
      const payload = mode === 'login' ? { email, password } : { fullName, email, password, district };
      const res = await api.post(endpoint, payload);
      const { user, accessToken, refreshToken } = res.data.data;
      dispatch(setSession({ user, accessToken, refreshToken }));
      navigate(ROLE_ROUTES[user.role] || '/farmer');
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (acc: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email: acc.email, password: acc.password });
      const { user, accessToken, refreshToken } = res.data.data;
      dispatch(setSession({ user, accessToken, refreshToken }));
      navigate(ROLE_ROUTES[user.role] || '/');
    } catch {
      setError('Failed demo login. Verify backend port 8094.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-12">
        <section className="space-y-7 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Sprout className="h-3.5 w-3.5" /> Enterprise Smart Agriculture, AI, IoT &amp; Mandi Platform
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Precision Farming, <span className="text-emerald-400">IoT Irrigation &amp; Direct Marketplaces</span>
          </h1>
          <p className="max-w-2xl text-base text-slate-300">
            Empowering farmers, FPO cooperatives, agronomists, equipment providers, and buyers with soil NPK diagnostics,
            FastAPI crop &amp; disease AI screening, MQTT sensor telemetry, overlap-free tractor rentals, and transparent billing.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: BrainCircuit, title: 'AI Crop & Disease Screening', desc: 'Explainable NPK + weather recommendations & validated leaf screening with agronomist referrals.' },
              { icon: Cpu, title: 'MQTT & Soil Sensor Alerts', desc: 'Deduplicated telemetry ingestion triggering water-shortage notifications below moisture thresholds.' },
              { icon: Tractor, title: 'Overlap-Free Equipment Rentals', desc: 'Date-locked tractor & drone scheduling, operator assignments, and zero-negative input depots.' },
              { icon: CloudRain, title: 'Farm P&L, Mandis & Schemes', desc: 'Live marketplace Razorpay verification, regional APMC price labels, and verified Govt scheme references.' },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-emerald-900/50 bg-forest-950/60 p-4">
                <f.icon className="mb-2 h-5 w-5 text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-emerald-900/50 bg-forest-950/50 p-4">
            <h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <Landmark className="h-4 w-4" /> Reference Mandi Prices &amp; Official Schemes ({catalog?.schemes?.length || 0})
            </h2>
            <div className="grid gap-2 sm:grid-cols-2 text-xs">
              {(catalog?.marketPrices || []).map((m: { _id: string; cropName: string; marketName: string; modalPriceQtl: number; dataSourceType: string }) => (
                <div key={m._id} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2">
                  <div>
                    <div className="font-semibold text-white">{m.cropName}</div>
                    <div className="text-[11px] text-slate-400">{m.marketName} • {m.dataSourceType}</div>
                  </div>
                  <span className="font-bold text-emerald-300">₹{m.modalPriceQtl}/Qtl</span>
                </div>
              ))}
              {(catalog?.schemes || []).map((s: { _id: string; schemeCode: string; title: string; scope: string }) => (
                <div key={s._id} className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-slate-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span><strong className="text-white">{s.schemeCode}</strong> — {s.title} ({s.scope})</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lg:col-span-5">
          <div className="rounded-2xl border border-emerald-900/60 bg-forest-950/90 p-6 shadow-2xl">
            <div className="mb-5 flex rounded-lg bg-slate-950 p-1">
              <button type="button" onClick={() => setMode('login')} className={`flex-1 rounded-md py-2 text-xs font-semibold ${mode === 'login' ? 'bg-leaf-600 text-white' : 'text-slate-400'}`}>
                Portal Login
              </button>
              <button type="button" onClick={() => setMode('register')} className={`flex-1 rounded-md py-2 text-xs font-semibold ${mode === 'register' ? 'bg-leaf-600 text-white' : 'text-slate-400'}`}>
                Farmer Signup
              </button>
            </div>

            {error && <div className="mb-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === 'register' && (
                <div className="grid grid-cols-2 gap-2">
                  <input required placeholder="Farmer Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
                  <input required placeholder="District" value={district} onChange={(e) => setDistrict(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Email Address</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
              </div>

              <button disabled={loading} type="submit" className="w-full rounded-lg bg-leaf-600 py-2.5 text-sm font-semibold text-white hover:bg-leaf-500 disabled:opacity-50">
                {loading ? 'Signing In...' : mode === 'login' ? 'Sign In to AGRICORE' : 'Create Farmer Account'}
              </button>
            </form>

            <div className="mt-5 border-t border-emerald-900/50 pt-4">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300/80">
                1-Click Role Dashboards (All 8 Roles)
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button key={acc.email} type="button" disabled={loading} onClick={() => quickLogin(acc)} className="rounded-lg border border-emerald-900/60 bg-slate-950 px-2.5 py-2 text-left text-xs hover:border-leaf-500 hover:bg-forest-900/60">
                    <div className="font-semibold text-white">{acc.label}</div>
                    <div className="truncate text-[10px] text-slate-400">{acc.email}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
