import { Link, Navigate, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { APP_ROUTES } from '../../constants/routes.js';
import { isCandidateRole, isHrOperationalRole } from '../../constants/roles.js';
import {
  HR_MASTER_ITEMS,
  CANDIDATE_MASTER_ITEMS,
  isSidebarItemEnabled,
} from '../../constants/sidebarMaster.js';
import { companyApi } from '../../api/companyApi.js';
import { LoadingSkeleton } from '../common/LoadingSkeleton.jsx';

export function MasterRouteGuard({ section, masterKey, children }) {
  const { user } = useAuth();
  const shouldEnforce =
    (section === 'hr' && isHrOperationalRole(user?.role)) ||
    (section === 'candidate' && isCandidateRole(user?.role));

  const { data: configRes } = useQuery({
    queryKey: ['master-sidebar-config'],
    queryFn: () => companyApi.getSidebarConfig(),
    enabled: Boolean(user && shouldEnforce),
    staleTime: 10000,
    retry: false,
  });

  if (!shouldEnforce || !masterKey) return children;

  const config = configRes?.data;
  if (isSidebarItemEnabled(config, section, masterKey)) {
    return children;
  }

  const catalog = section === 'candidate' ? CANDIDATE_MASTER_ITEMS : HR_MASTER_ITEMS;
  const firstActive = catalog.find((item) => isSidebarItemEnabled(config, section, item.key));

  return (
    <div className="max-w-xl mx-auto mt-12 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm space-y-4">
      <div className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
        <EyeOff className="h-6 w-6" />
      </div>
      <h2 className="text-lg font-bold text-slate-900">Section Disabled by Admin</h2>
      <p className="text-sm text-slate-600">
        Your organization&apos;s Admin has hidden this section in the Master Sidebar configuration.
      </p>
      {firstActive && (
        <Link
          to={firstActive.to}
          className="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
        >
          Go to {firstActive.label}
        </Link>
      )}
    </div>
  );
}

export function ProtectedRoute({ children, requireCompany = true, allowedRoles = null }) {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="p-8 max-w-4xl mx-auto">
        <LoadingSkeleton rows={5} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={APP_ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return (
      <Navigate
        to={isCandidateRole(user?.role) ? APP_ROUTES.CANDIDATE_JOBS : APP_ROUTES.DASHBOARD}
        replace
      />
    );
  }

  if (
    requireCompany &&
    !isCandidateRole(user?.role) &&
    !user?.companyId &&
    location.pathname !== APP_ROUTES.ONBOARDING_COMPANY
  ) {
    return <Navigate to={APP_ROUTES.ONBOARDING_COMPANY} replace />;
  }

  return children;
}
