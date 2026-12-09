import { Bell, LogOut, ShieldCheck, Sprout } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout, RootState } from '../store';

export const ROLE_ROUTES: Record<string, string> = {
  SUPER_ADMIN: '/super-admin',
  ORG_ADMIN: '/org-admin',
  FARMER: '/farmer',
  AGRONOMIST: '/agronomist',
  INVENTORY_MANAGER: '/inventory',
  EQUIPMENT_MANAGER: '/equipment',
  BUYER: '/buyer',
  FIELD_WORKER: '/worker',
};

export function Navbar({ unreadCount = 0 }: { unreadCount?: number }) {
  const user = useSelector((s: RootState) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-900/60 bg-forest-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to={user ? ROLE_ROUTES[user.role] || '/' : '/'} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-leaf-600 text-white shadow">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-extrabold tracking-tight text-white">AGRICORE</span>
            <span className="ml-2 rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              SMART AGRI ERP
            </span>
          </div>
        </Link>

        {user ? (
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-lg border border-emerald-800/70 bg-forest-900/80 px-3 py-1.5 text-xs md:flex">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span className="font-medium text-slate-200">{user.fullName}</span>
              <span className="rounded bg-emerald-950 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                {user.role.replace(/_/g, ' ')}
              </span>
            </div>
            <div className="relative flex items-center text-slate-300" title="Alerts">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-800/70 bg-forest-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-forest-800"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        ) : (
          <div className="hidden text-xs font-medium text-emerald-300/80 sm:block">
            8 Role Portals • AI Crop &amp; Leaf Screening • IoT MQTT Telemetry • Mandi &amp; Marketplace
          </div>
        )}
      </div>
    </header>
  );
}
