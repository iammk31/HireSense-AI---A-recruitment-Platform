import { NavLink, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Sparkles,
  MessageSquareCode,
  ClipboardCheck,
  BarChart3,
  UserPlus,
  Settings,
  LogOut,
  BrainCircuit,
  FileText,
  Send,
  Code2,
} from 'lucide-react';
import { APP_ROUTES } from '../../constants/routes.js';
import { isCandidateRole } from '../../constants/roles.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';

const HR_NAV_ITEMS = [
  { label: 'Dashboard', to: APP_ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Jobs (JDs)', to: APP_ROUTES.JOBS, icon: Briefcase },
  { label: 'Candidates', to: APP_ROUTES.CANDIDATES, icon: Users },
  { label: 'Resume Screening', to: APP_ROUTES.RESUME_SCREENING, icon: Sparkles },
  { label: 'Assessments', to: APP_ROUTES.ASSESSMENTS, icon: ClipboardCheck },
  { label: 'AI Interviews', to: APP_ROUTES.AI_INTERVIEWS, icon: MessageSquareCode },
  { label: 'Analytics', to: APP_ROUTES.ANALYTICS, icon: BarChart3 },
  { label: 'Team', to: APP_ROUTES.TEAM, icon: UserPlus },
  { label: 'Settings', to: APP_ROUTES.SETTINGS, icon: Settings },
];

const CANDIDATE_NAV_ITEMS = [
  { label: 'Open JDs', to: APP_ROUTES.CANDIDATE_JOBS, icon: Briefcase },
  { label: 'Applied JDs', to: APP_ROUTES.CANDIDATE_APPLICATIONS, icon: Send },
  { label: 'Assessments', to: APP_ROUTES.CANDIDATE_TESTS, icon: Code2, showBadge: true },
  { label: 'My Resume (OCR)', to: APP_ROUTES.CANDIDATE_RESUME, icon: FileText },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const candidateMode = isCandidateRole(user?.role);

  const { data: portalTestsRes } = useQuery({
    queryKey: ['portal-assessments'],
    queryFn: () => aiInterviewApi.listPortalAssessments(),
    enabled: candidateMode,
    refetchInterval: candidateMode ? 15000 : false,
  });

  const pendingTestsCount = candidateMode
    ? (portalTestsRes?.data || []).filter((t) => t.status === 'ASSIGNED' || t.status === 'IN_PROGRESS').length
    : 0;

  const navItems = candidateMode ? CANDIDATE_NAV_ITEMS : HR_NAV_ITEMS;

  const handleLogout = async () => {
    await logout();
    navigate(APP_ROUTES.LOGIN);
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col shrink-0 min-h-screen">
      <div className="h-16 px-5 flex items-center gap-2.5 border-b border-slate-800">
        <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
          <BrainCircuit className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-white leading-tight">HireSense AI</p>
          <p className="text-[11px] text-slate-400">
            {candidateMode ? 'Candidate Portal' : 'HR & Admin Suite'}
          </p>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ label, to, icon: Icon, showBadge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === APP_ROUTES.DASHBOARD}
            className={({ isActive }) =>
              `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </span>
            {showBadge && pendingTestsCount > 0 && (
              <span className="rounded-full bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5">
                {pendingTestsCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-800">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-rose-300 transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
