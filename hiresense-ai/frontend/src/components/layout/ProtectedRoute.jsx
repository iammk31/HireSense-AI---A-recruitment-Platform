import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { APP_ROUTES } from '../../constants/routes.js';
import { isCandidateRole } from '../../constants/roles.js';
import { LoadingSkeleton } from '../common/LoadingSkeleton.jsx';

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
