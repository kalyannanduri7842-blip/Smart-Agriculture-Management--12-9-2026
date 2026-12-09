import { useQuery } from '@tanstack/react-query';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function OrgAdminPortalPage() {
  const { data: analytics } = useQuery({ queryKey: ['org-analytics'], queryFn: async () => (await api.get('/analytics')).data.data });
  const { data: gov } = useQuery({ queryKey: ['org-gov'], queryFn: async () => (await api.get('/admin/governance')).data.data });
  const kpis = analytics?.kpis;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Agriculture Organization (FPO) Admin Dashboard</h1>
          <p className="text-sm text-slate-400">Monitor cooperative member farmers, total cultivated acreage, equipment fleet &amp; net crop revenue.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Member Farmers', val: kpis?.farmersCount ?? 0 },
            { label: 'Cultivated Area (Acres)', val: kpis?.totalCultivatedAcres ?? 0 },
            { label: 'Low Stock Warehouse Inputs', val: kpis?.lowStockItems ?? 0 },
            { label: 'Cooperative Income', val: `₹${(kpis?.totalIncome ?? 0).toLocaleString()}` },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-4">
              <div className="text-xs text-slate-400">{k.label}</div>
              <div className="mt-1 text-2xl font-bold text-white">{k.val}</div>
            </div>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 lg:col-span-7">
            <h2 className="mb-4 text-base font-semibold text-white">Cooperative Cashflow (INR)</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics?.monthlyFinancialSeries || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#052e16', borderColor: '#166534', color: '#f8fafc' }} />
                  <Bar dataKey="income" fill="#22c55e" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 lg:col-span-5 text-xs">
            <h2 className="mb-3 text-base font-semibold text-white">Registered Member Farmers ({gov?.farmers?.length || 0})</h2>
            <div className="space-y-2">
              {(gov?.farmers || []).map((f: { _id: string; fullName: string; village: string; district: string; totalAcres: number }) => (
                <div key={f._id} className="flex justify-between rounded-xl bg-slate-950 p-3">
                  <div>
                    <div className="font-bold text-white">{f.fullName}</div>
                    <div className="text-slate-400">{f.village}, {f.district}</div>
                  </div>
                  <span className="font-semibold text-emerald-300">{f.totalAcres} Acres</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
