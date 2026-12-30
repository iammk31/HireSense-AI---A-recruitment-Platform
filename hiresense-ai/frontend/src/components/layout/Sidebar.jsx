import { useState } from 'react';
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
  UserCircle,
  Video,
  PanelLeftClose,
  PanelLeftOpen,
  Bot,
  SlidersHorizontal,
} from 'lucide-react';
import { APP_ROUTES } from '../../constants/routes.js';
import { isAdminRole, isCandidateRole } from '../../constants/roles.js';
import { isSidebarItemEnabled } from '../../constants/sidebarMaster.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { companyApi } from '../../api/companyApi.js';

const ADMIN_NAV_ITEMS = [
  { label: 'Admin Overview', to: APP_ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'HR Team', to: APP_ROUTES.TEAM, icon: UserPlus },
  { label: 'Master', to: APP_ROUTES.MASTER, icon: SlidersHorizontal },
  { label: 'Jobs Overview', to: APP_ROUTES.JOBS, icon: Briefcase },
  { label: 'Candidates Data', to: APP_ROUTES.CANDIDATES, icon: Users },
  { label: 'Analytics', to: APP_ROUTES.ANALYTICS, icon: BarChart3 },
  { label: 'Settings', to: APP_ROUTES.SETTINGS, icon: Settings },
];

const HR_NAV_ITEMS = [
  { masterKey: 'DASHBOARD', label: 'Dashboard', to: APP_ROUTES.DASHBOARD, icon: LayoutDashboard },
  { masterKey: 'JOBS', label: 'Jobs (JDs)', to: APP_ROUTES.JOBS, icon: Briefcase },
  { masterKey: 'CANDIDATES', label: 'Candidates', to: APP_ROUTES.CANDIDATES, icon: Users },
  { masterKey: 'RESUME_SCREENING', label: 'Resume Screening', to: APP_ROUTES.RESUME_SCREENING, icon: Sparkles },
  { masterKey: 'ASSESSMENTS', label: 'Assessments', to: APP_ROUTES.ASSESSMENTS, icon: ClipboardCheck },
  { masterKey: 'VIDEO_INTERVIEWS', label: 'Video Interviews', to: APP_ROUTES.VIDEO_INTERVIEWS, icon: Video },
  { masterKey: 'AI_INTERVIEWS', label: 'AI Interviews', to: APP_ROUTES.AI_INTERVIEWS, icon: MessageSquareCode },
  { masterKey: 'ANALYTICS', label: 'Analytics', to: APP_ROUTES.ANALYTICS, icon: BarChart3 },
];

const CANDIDATE_NAV_ITEMS = [
  { masterKey: 'OPEN_JDS', label: 'Open JDs', to: APP_ROUTES.CANDIDATE_JOBS, icon: Briefcase },
  { masterKey: 'APPLIED_JDS', label: 'Applied JDs', to: APP_ROUTES.CANDIDATE_APPLICATIONS, icon: Send },
  { masterKey: 'ASSESSMENTS', label: 'Assessments', to: APP_ROUTES.CANDIDATE_TESTS, icon: Code2, badgeKey: 'tests' },
  { masterKey: 'AI_INTERVIEWS', label: 'AI Interviews', to: APP_ROUTES.CANDIDATE_INTERVIEWS, icon: Bot, badgeKey: 'interviews' },
  { masterKey: 'RESUME', label: 'Resume', to: APP_ROUTES.CANDIDATE_RESUME, icon: FileText },
  { masterKey: 'PROFILE', label: 'Profile', to: APP_ROUTES.CANDIDATE_PROFILE, icon: UserCircle },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('hiresense_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const candidateMode = isCandidateRole(user?.role);
  const adminMode = isAdminRole(user?.role);

  const { data: sidebarConfigRes } = useQuery({
    queryKey: ['master-sidebar-config'],
    queryFn: () => companyApi.getSidebarConfig(),
    enabled: Boolean(user),
    refetchInterval: 15000,
    retry: false,
  });
  const masterConfig = sidebarConfigRes?.data;

  const { data: portalTestsRes } = useQuery({
    queryKey: ['portal-assessments'],
    queryFn: () => aiInterviewApi.listPortalAssessments(),
    enabled: candidateMode,
    refetchInterval: candidateMode ? 15000 : false,
  });

  const { data: portalInterviewsRes } = useQuery({
    queryKey: ['portal-interviews'],
    queryFn: () => aiInterviewApi.listPortalInterviews(),
    enabled: candidateMode,
    refetchInterval: candidateMode ? 15000 : false,
  });

  const pendingTestsCount = candidateMode
    ? (portalTestsRes?.data || []).filter((t) => t.status === 'ASSIGNED' || t.status === 'IN_PROGRESS').length
    : 0;
  const pendingInterviewsCount = candidateMode
    ? (portalInterviewsRes?.data || []).filter((i) => i.status === 'SCHEDULED' || i.status === 'IN_PROGRESS').length
    : 0;

  const badgeCounts = { tests: pendingTestsCount, interviews: pendingInterviewsCount };

  const navItems = candidateMode
    ? CANDIDATE_NAV_ITEMS.filter((item) => isSidebarItemEnabled(masterConfig, 'candidate', item.masterKey))
    : adminMode
    ? ADMIN_NAV_ITEMS
    : HR_NAV_ITEMS.filter((item) => isSidebarItemEnabled(masterConfig, 'hr', item.masterKey));

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('hiresense_sidebar_collapsed', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleLogout = async () => {
    await logout();
    navigate(APP_ROUTES.LOGIN);
  };

  return (
    <aside
      className={`${
        collapsed ? 'w-20' : 'w-64'
      } h-screen sticky top-0 bg-slate-900 text-slate-200 flex flex-col shrink-0 transition-all duration-200 border-r border-slate-800 z-30`}
    >
      <div
        className={`h-16 flex items-center border-b border-slate-800 shrink-0 ${
          collapsed ? 'justify-center px-2' : 'justify-between px-4'
        }`}
      >
        {!collapsed && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-9 w-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white leading-tight truncate">HireSense AI</p>
              <p className="text-[11px] text-slate-400 truncate">
                {candidateMode ? 'Candidate Portal' : adminMode ? 'Admin Control Center' : 'HR Workspace'}
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={toggleCollapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
        >
          {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map(({ label, to, icon: Icon, badgeKey }) => {
          const badgeCount = badgeKey ? badgeCounts[badgeKey] || 0 : 0;
          return (
            <NavLink
              key={to}
              to={to}
              end={to === APP_ROUTES.DASHBOARD}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `relative flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </span>
              {badgeCount > 0 && (
                <span
                  className={
                    collapsed
                      ? 'absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-400'
                      : 'rounded-full bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 shrink-0'
                  }
                >
                  {collapsed ? '' : badgeCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-800 shrink-0">
        <button
          type="button"
          onClick={handleLogout}
          title={collapsed ? 'Logout' : undefined}
          className={`w-full flex items-center ${
            collapsed ? 'justify-center px-2' : 'gap-3 px-3.5'
          } py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-rose-300 transition-colors`}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
