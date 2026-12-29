import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { companyApi } from '../../api/companyApi.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { APP_ROUTES } from '../../constants/routes.js';

export function AcceptInvitationPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const { isAuthenticated, setAuthSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleAccept = async () => {
    setStatus('loading');
    setError('');
    try {
      const res = await companyApi.acceptInvitation(token);
      setAuthSession({ user: res.data.user, accessToken: res.data.accessToken });
      showToast({ title: 'Invitation accepted', message: 'Welcome to the team!', type: 'success' });
      navigate(APP_ROUTES.DASHBOARD, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to accept invitation');
      setStatus('error');
    }
  };

  useEffect(() => {
    if (!token) setError('Missing invitation token');
  }, [token]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
        <h1 className="text-xl font-bold text-slate-900 mb-2">Team Invitation</h1>
        <p className="text-sm text-slate-500 mb-6">Join your company workspace on HireSense AI.</p>

        {error && <div className="mb-4 rounded-lg bg-rose-50 border border-rose-200 p-3 text-sm text-rose-700">{error}</div>}

        {!isAuthenticated ? (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">Sign in or register with the invited email address to accept.</p>
            <div className="flex gap-3 justify-center">
              <Link to={APP_ROUTES.LOGIN} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
                Sign In
              </Link>
              <Link to={APP_ROUTES.REGISTER} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">
                Register
              </Link>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={!token || status === 'loading'}
            onClick={handleAccept}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {status === 'loading' ? 'Joining workspace...' : 'Accept Invitation'}
          </button>
        )}
      </div>
    </div>
  );
}
