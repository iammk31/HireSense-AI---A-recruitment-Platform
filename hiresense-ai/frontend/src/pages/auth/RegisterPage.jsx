import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BrainCircuit, UserCheck, Briefcase, ShieldCheck } from 'lucide-react';
import { authApi } from '../../api/authApi.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { APP_ROUTES } from '../../constants/routes.js';
import { ROLES } from '../../constants/roles.js';

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  password: z.string().min(8, 'Minimum 8 characters'),
});

const REGISTER_ROLES = [
  { id: ROLES.CANDIDATE, label: 'Candidate', icon: UserCheck, desc: 'Browse JDs, upload OCR resume, apply & take tests' },
  { id: ROLES.RECRUITER, label: 'Recruiter / HR', icon: Briefcase, desc: 'Create JDs, review resumes & generate AI tests' },
  { id: ROLES.COMPANY_ADMIN, label: 'Admin', icon: ShieldCheck, desc: 'Set up company workspace & manage team' },
];

export function RegisterPage() {
  const { setAuthSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const [selectedRole, setSelectedRole] = useState(ROLES.CANDIDATE);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    setServerError('');
    try {
      const res = await authApi.register({ ...values, role: selectedRole });
      setAuthSession(res.data);

      if (selectedRole === ROLES.CANDIDATE) {
        showToast({
          title: 'Candidate account created',
          message: 'Welcome to the Candidate Portal! Upload your resume or apply to open JDs.',
          type: 'success',
        });
        navigate(APP_ROUTES.CANDIDATE_JOBS, { replace: true });
        return;
      }

      showToast({ title: 'Account created', message: 'Next step: set up your company profile', type: 'success' });
      navigate(APP_ROUTES.ONBOARDING_COMPANY, { replace: true });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed');
    }
  };

  const activeInfo = REGISTER_ROLES.find((r) => r.id === selectedRole) || REGISTER_ROLES[0];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
            <BrainCircuit className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Create Account</h1>
            <p className="text-xs text-slate-500">Choose your role: Candidate, Recruiter, or Admin</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1 mb-3">
          {REGISTER_ROLES.map((r) => {
            const Icon = r.icon;
            const active = selectedRole === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRole(r.id)}
                className={`flex items-center justify-center gap-1 rounded-lg py-2 px-2 text-xs font-semibold transition ${
                  active ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {r.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-500 mb-5">{activeInfo.desc}</p>

        {serverError && (
          <div className="mb-4 rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm text-rose-700">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
              <input
                {...register('firstName')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
              {errors.firstName && <p className="text-xs text-rose-600 mt-1">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
              <input
                {...register('lastName')}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
              />
              {errors.lastName && <p className="text-xs text-rose-600 mt-1">{errors.lastName.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            />
            {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              {...register('password')}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            />
            {errors.password && <p className="text-xs text-rose-600 mt-1">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {isSubmitting ? 'Creating account...' : `Register as ${activeInfo.label}`}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to={APP_ROUTES.LOGIN} className="font-semibold text-indigo-600 hover:text-indigo-700">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
