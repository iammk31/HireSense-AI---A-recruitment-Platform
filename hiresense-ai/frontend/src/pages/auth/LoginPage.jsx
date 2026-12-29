import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BrainCircuit, ShieldCheck, Briefcase, UserCheck } from 'lucide-react';
import { authApi } from '../../api/authApi.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { APP_ROUTES } from '../../constants/routes.js';
import { ROLES } from '../../constants/roles.js';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

const ROLE_PORTALS = [
  {
    id: 'ADMIN',
    label: 'Admin',
    icon: ShieldCheck,
    hint: 'Company Admin workspace & team governance',
    demoEmail: 'admin@hiresense.ai',
  },
  {
    id: 'RECRUITER',
    label: 'Recruiter / HR',
    icon: Briefcase,
    hint: 'Create JDs, screen OCR resumes & generate AI tests',
    demoEmail: 'recruiter@hiresense.ai',
  },
  {
    id: 'CANDIDATE',
    label: 'Candidate',
    icon: UserCheck,
    hint: 'Browse JDs, upload OCR resume, apply & take coding tests',
    demoEmail: 'candidate@hiresense.ai',
  },
];

export function LoginPage() {
  const { setAuthSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState('');
  const [activePortal, setActivePortal] = useState('RECRUITER');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    setServerError('');
    try {
      const res = await authApi.login(values);
      setAuthSession(res.data);
      const user = res.data.user;
      showToast({ title: 'Welcome back', message: `Signed in as ${user?.role?.replace(/_/g, ' ')}`, type: 'success' });

      if (user?.role === ROLES.CANDIDATE) {
        navigate(APP_ROUTES.CANDIDATE_JOBS, { replace: true });
        return;
      }

      const nextPath = location.state?.from?.pathname || APP_ROUTES.DASHBOARD;
      navigate(user?.companyId ? nextPath : APP_ROUTES.ONBOARDING_COMPANY, { replace: true });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  const selectedPortal = ROLE_PORTALS.find((p) => p.id === activePortal) || ROLE_PORTALS[1];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
            <BrainCircuit className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">HireSense AI</h1>
            <p className="text-xs text-slate-500">Unified Auth · Admin, Recruiter & Candidate</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1 mb-4">
          {ROLE_PORTALS.map((portal) => {
            const Icon = portal.icon;
            const active = activePortal === portal.id;
            return (
              <button
                key={portal.id}
                type="button"
                onClick={() => {
                  setActivePortal(portal.id);
                  setValue('email', portal.demoEmail);
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 px-2 text-xs font-semibold transition ${
                  active ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {portal.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-slate-500 mb-5">{selectedPortal.hint}</p>

        {serverError && (
          <div className="mb-4 rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm text-rose-700">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              placeholder={selectedPortal.demoEmail}
            />
            {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <Link to={APP_ROUTES.FORGOT_PASSWORD} className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              {...register('password')}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              placeholder="••••••••"
            />
            {errors.password && <p className="text-xs text-rose-600 mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {isSubmitting ? 'Signing in...' : `Sign In as ${selectedPortal.label}`}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          New to HireSense AI?{' '}
          <Link to={APP_ROUTES.REGISTER} className="font-semibold text-indigo-600 hover:text-indigo-700">
            Create Candidate or Recruiter account
          </Link>
        </p>
      </div>
    </div>
  );
}
