import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider, useSelector } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AgronomistPortalPage } from './pages/AgronomistPortalPage';
import { BuyerPortalPage } from './pages/BuyerPortalPage';
import { EquipmentPortalPage } from './pages/EquipmentPortalPage';
import { FarmerPortalPage } from './pages/FarmerPortalPage';
import { InventoryPortalPage } from './pages/InventoryPortalPage';
import { LandingLoginPage } from './pages/LandingLoginPage';
import { OrgAdminPortalPage } from './pages/OrgAdminPortalPage';
import { SuperAdminPortalPage } from './pages/SuperAdminPortalPage';
import { WorkerPortalPage } from './pages/WorkerPortalPage';
import { RootState, store, UserRole } from './store';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

function RoleGuard({ allowed, children }: { allowed: UserRole[]; children: JSX.Element }) {
  const user = useSelector((s: RootState) => s.auth.user);
  if (!user || !allowed.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingLoginPage />} />
      <Route path="/super-admin" element={<RoleGuard allowed={['SUPER_ADMIN']}><SuperAdminPortalPage /></RoleGuard>} />
      <Route path="/org-admin" element={<RoleGuard allowed={['ORG_ADMIN', 'SUPER_ADMIN']}><OrgAdminPortalPage /></RoleGuard>} />
      <Route path="/farmer" element={<RoleGuard allowed={['FARMER', 'SUPER_ADMIN']}><FarmerPortalPage /></RoleGuard>} />
      <Route path="/agronomist" element={<RoleGuard allowed={['AGRONOMIST', 'ORG_ADMIN', 'SUPER_ADMIN']}><AgronomistPortalPage /></RoleGuard>} />
      <Route path="/inventory" element={<RoleGuard allowed={['INVENTORY_MANAGER', 'ORG_ADMIN', 'SUPER_ADMIN']}><InventoryPortalPage /></RoleGuard>} />
      <Route path="/equipment" element={<RoleGuard allowed={['EQUIPMENT_MANAGER', 'ORG_ADMIN', 'SUPER_ADMIN']}><EquipmentPortalPage /></RoleGuard>} />
      <Route path="/buyer" element={<RoleGuard allowed={['BUYER', 'SUPER_ADMIN']}><BuyerPortalPage /></RoleGuard>} />
      <Route path="/worker" element={<RoleGuard allowed={['FIELD_WORKER', 'FARMER', 'SUPER_ADMIN']}><WorkerPortalPage /></RoleGuard>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
