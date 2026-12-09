import { useQuery } from '@tanstack/react-query';
import { Building2, ShieldAlert, TrendingUp, Users } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function SuperAdminPortalPage() {
  const { data: analytics } = useQuery({ queryKey: ['sa-analytics'], queryFn: async () => (await api.get('/analytics')).data.data });
  const { data: gov } = useQuery({ queryKey: ['sa-gov'], queryFn: async () => (await api.get('/admin/governance')).data.data });
  const kpis = analytics?.kpis;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div>
          <h1 className="text-2xl font-bold text-white">AGRICORE Platform Super Admin</h1>
          <p className="text-sm text-slate-400">Multi-organization agricultural telemetry, cultivated acreage, income analytics &amp; RBAC audit logs.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: 'Organizations', val: kpis?.organizationsCount ?? 0 },
            { label: 'Registered Farmers', val: kpis?.farmersCount ?? 0 },
            { label: 'Total Cultivated Acres', val: kpis?.totalCultivatedAcres ?? 0 },
            { label: 'Active Crops', val: kpis?.activeCrops ?? 0 },
            { label: 'Platform Farm Net Profit', val: `₹${(kpis?.netProfit ?? 0).toLocaleString()}` },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-4">
              <div className="text-xs text-slate-400">{k.label}</div>
              <div className="mt-1 text-xl font-bold text-white">{k.val}</div>
            </div>
          ))}
        </div>

        <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
            <TrendingUp className="h-5 w-5 text-emerald-400" /> Monthly Farm Income vs Expense Trend (INR)
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics?.monthlyFinancialSeries || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#052e16', borderColor: '#166534', color: '#f8fafc' }} />
                <Area type="monotone" dataKey="income" stroke="#22c55e" fill="#22c55e33" />
                <Area type="monotone" dataKey="expenses" stroke="#f59e0b" fill="#f59e0b22" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><Building2 className="h-4 w-4 text-emerald-400" /> Organizations ({gov?.orgs?.length || 0})</h3>
            {(gov?.orgs || []).map((o: { _id: string; name: string; code: string; district: string }) => (
              <div key={o._id} className="rounded-lg bg-slate-950 px-3 py-2 mb-2">
                <div className="font-semibold text-white">{o.name} ({o.code})</div>
                <div className="text-slate-400">{o.district}</div>
              </div>
            ))}
          </section>
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><Users className="h-4 w-4 text-sky-400" /> Users ({gov?.users?.length || 0})</h3>
            <div className="max-h-56 space-y-1.5 overflow-y-auto">
              {(gov?.users || []).map((u: { _id: string; fullName: string; email: string; role: string }) => (
                <div key={u._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2">
                  <span className="text-slate-200">{u.fullName}</span>
                  <span className="text-emerald-300">{u.role}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border border-emerald-900/50 bg-forest-950/60 p-5 text-xs">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><ShieldAlert className="h-4 w-4 text-amber-400" /> Audit Trail</h3>
            <div className="max-h-56 space-y-1.5 overflow-y-auto">
              {(gov?.auditLogs || []).map((a: { _id: string; action: string; actorRole: string }) => (
                <div key={a._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2">
                  <span className="text-slate-200">{a.action}</span>
                  <span className="text-slate-400">{a.actorRole}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
