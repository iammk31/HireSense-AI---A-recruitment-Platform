import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  BrainCircuit,
  ShieldCheck,
  Briefcase,
  UserCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  FileScan,
  Code2,
} from 'lucide-react';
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
    label: 'Recruiter',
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

const HIGHLIGHTS = [
  {
    icon: FileScan,
    title: 'OCR Resume Intelligence',
    desc: 'Extract skills, experience & projects from PDF, DOCX, and scanned images.',
    tone: 'text-cyan-300 bg-cyan-400/15 border-cyan-400/20',
  },
  {
    icon: Sparkles,
    title: 'AI Assessment Generator',
    desc: 'Auto-create JD-tailored MCQs and coding problems in seconds.',
    tone: 'text-indigo-300 bg-indigo-400/15 border-indigo-400/20',
  },
  {
    icon: Code2,
    title: '12 Live Compilers',
    desc: 'Execute JS, TS, Python, C, C++, Java, Go, Rust, PHP, Ruby, Bash & SQL.',
    tone: 'text-emerald-300 bg-emerald-400/15 border-emerald-400/20',
  },
];

export function LoginPage() {
  const { setAuthSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState('');
  const [activePortal, setActivePortal] = useState('RECRUITER');
  const [showPassword, setShowPassword] = useState(false);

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

      if (location.state?.from?.pathname) {
        const fromPath = location.state.from.pathname;
        if (fromPath.startsWith('/interview-room/')) {
          navigate(fromPath, { replace: true });
          return;
        }
      }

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
    <div className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center p-4 sm:p-6">
      {/* Animated Ambient Aurora Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-28 -left-24 h-96 w-96 rounded-full bg-indigo-600/30 blur-[110px]" />
        <div className="animate-float-reverse absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="animate-float-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-cyan-500/15 blur-[100px]" />
        {/* Subtle Dot/Grid Overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Feature Showcase */}
        <div className="hidden lg:flex lg:col-span-6 flex-col space-y-6 text-white pr-4">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-indigo-200 backdrop-blur-md">
            <BrainCircuit className="h-4 w-4 text-indigo-300" />
            HireSense AI · Talent Intelligence Platform
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-extrabold tracking-tight leading-tight">
              Smart Hiring,{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Powered by AI.
              </span>
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              One unified workspace for Admins, Recruiters, and Candidates — from JD creation and OCR resume screening to live multi-language coding assessments.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl bg-white/[0.06] border border-white/10 p-4 backdrop-blur-md hover:bg-white/[0.09] transition"
                >
                  <div className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${item.tone}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{item.title}</p>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Glassmorphic Auth Card */}
        <div className="lg:col-span-6 w-full max-w-md mx-auto">
          <div className="rounded-3xl bg-white/95 backdrop-blur-xl border border-white/60 shadow-2xl shadow-indigo-950/50 p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
                <BrainCircuit className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Sign in to HireSense AI</h2>
                <p className="text-xs text-slate-500">Select your portal role to continue</p>
              </div>
            </div>

            {/* Role Selector Tabs */}
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1.5 mb-3">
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
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-white text-indigo-700 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {portal.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-slate-500 mb-5 px-0.5">{selectedPortal.hint}</p>

            {serverError && (
              <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm text-rose-700">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/70 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 focus:outline-none transition"
                    placeholder={selectedPortal.demoEmail}
                  />
                </div>
                {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Password
                  </label>
                  <Link
                    to={APP_ROUTES.FORGOT_PASSWORD}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('password')}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50/70 pl-10 pr-10 py-2.5 text-sm text-slate-900 focus:bg-white focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 focus:outline-none transition"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-rose-600 mt-1">{errors.password.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-60 transition-all"
              >
                {isSubmitting ? 'Signing in...' : `Sign In as ${selectedPortal.label}`}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-200 text-center text-sm text-slate-600">
              New to HireSense AI?{' '}
              <Link to={APP_ROUTES.REGISTER} className="font-semibold text-indigo-600 hover:text-indigo-700">
                Create an account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
