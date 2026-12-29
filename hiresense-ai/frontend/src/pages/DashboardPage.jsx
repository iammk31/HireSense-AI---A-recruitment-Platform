import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Briefcase,
  Users,
  CheckCircle2,
  CalendarCheck2,
  Plus,
  ArrowRight,
  Sparkles,
  Video,
  ClipboardCheck,
  UploadCloud,
  Activity,
  ExternalLink,
  Clock,
} from 'lucide-react';
import { analyticsApi } from '../api/analyticsApi.js';
import { aiInterviewApi } from '../api/aiInterviewApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { APP_ROUTES } from '../constants/routes.js';
import { isAdminRole } from '../constants/roles.js';
import { AdminDashboardPage } from './AdminDashboardPage.jsx';
import { CardSkeletonGrid, LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

const PIPELINE_COLORS = {
  APPLIED: 'bg-slate-500',
  SCREENING: 'bg-indigo-500',
  SHORTLISTED: 'bg-emerald-500',
  INTERVIEWING: 'bg-blue-500',
  OFFER: 'bg-purple-500',
  HIRED: 'bg-teal-500',
  REJECTED: 'bg-rose-500',
};

export function DashboardPage() {
  const { user } = useAuth();
  if (isAdminRole(user?.role)) {
    return <AdminDashboardPage />;
  }

  const { data, isLoading, error } = useQuery({
    queryKey: ['analytics-overview'],
    queryFn: () => analyticsApi.getOverview(),
  });

  const { data: videoRoomsRes } = useQuery({
    queryKey: ['video-rooms'],
    queryFn: () => aiInterviewApi.listVideoRooms(),
    retry: false,
  });

  const { data: assessmentsRes } = useQuery({
    queryKey: ['hr-assessments'],
    queryFn: () => aiInterviewApi.listAssessments({ limit: 5 }),
    retry: false,
  });

  const overview = data?.data || {};
  const kpis = overview.kpis || {};
  const recentJobs = overview.recentJobs || [];
  const recentCandidates = overview.recentCandidates || [];
  const pipeline = overview.pipelineBreakdown || [];
  const activities = overview.recentActivities || [];

  const videoRooms = videoRoomsRes?.data || [];
  const assessments = assessmentsRes?.data || [];

  const totalPipelineCount = Math.max(
    1,
    pipeline.reduce((sum, s) => sum + (s.count || 0), 0)
  );

  const statCards = [
    {
      label: 'Total Jobs',
      value: kpis.totalJobs ?? 0,
      sub: `${kpis.publishedJobs ?? 0} published`,
      icon: Briefcase,
      tone: 'from-indigo-600 to-violet-600 text-white',
      to: APP_ROUTES.JOBS,
    },
    {
      label: 'Total Candidates',
      value: kpis.totalCandidates ?? 0,
      sub: `${kpis.totalApplications ?? 0} applications`,
      icon: Users,
      tone: 'from-sky-500 to-blue-600 text-white',
      to: APP_ROUTES.CANDIDATES,
    },
    {
      label: 'Shortlisted',
      value: kpis.shortlisted ?? 0,
      sub: 'Ready for interviews',
      icon: CheckCircle2,
      tone: 'from-emerald-500 to-teal-600 text-white',
      to: APP_ROUTES.CANDIDATES,
    },
    {
      label: 'Interviews & Tests',
      value: (kpis.interviewsScheduled ?? 0) + videoRooms.length + assessments.length,
      sub: `${videoRooms.length} video rooms · ${assessments.length} tests`,
      icon: CalendarCheck2,
      tone: 'from-amber-500 to-orange-600 text-white',
      to: APP_ROUTES.VIDEO_INTERVIEWS,
    },
  ];

  const getInitials = (name) =>
    (name || 'C')
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('');

  return (
    <div className="space-y-6">
      {/* Hero Command Center */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/25 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-20 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              HR Command Center · {user?.role?.replace(/_/g, ' ')}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome back, {user?.firstName || 'Recruiter'}
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100/85">
              Monitor live hiring pipelines, OCR resume screening, AI coding assessments, and recorded video interviews in one place.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
            <Link
              to={APP_ROUTES.CREATE_JOB}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition"
            >
              <Plus className="h-4 w-4" /> Create Job
            </Link>
            <Link
              to={APP_ROUTES.RESUME_SCREENING}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur transition"
            >
              <UploadCloud className="h-4 w-4" /> Screen Resumes
            </Link>
            <Link
              to={APP_ROUTES.ASSESSMENTS}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur transition"
            >
              <ClipboardCheck className="h-4 w-4" /> AI Tests
            </Link>
            <Link
              to={APP_ROUTES.VIDEO_INTERVIEWS}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/90 hover:bg-emerald-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition"
            >
              <Video className="h-4 w-4" /> Video Call
            </Link>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          Unable to load dashboard overview. Verify backend services are running.
        </div>
      )}

      {/* KPI Metric Cards */}
      {isLoading ? (
        <CardSkeletonGrid count={4} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map(({ label, value, sub, icon: Icon, tone, to }) => (
            <Link
              key={label}
              to={to}
              className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm hover:shadow-lg hover:border-indigo-300 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p>
                  <p className="mt-2 text-3xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{sub}</p>
                </div>
                <div className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${tone} flex items-center justify-center shadow-sm shrink-0`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Row 1: Pipeline Funnel + Recent Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recruitment Pipeline</h2>
              <p className="text-xs text-slate-500">Candidate distribution across stages</p>
            </div>
            <Link to={APP_ROUTES.CANDIDATES} className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 hover:text-indigo-700">
              Pipeline <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {pipeline.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center rounded-xl bg-slate-50 border border-dashed border-slate-200">
              Pipeline stages will appear once applications arrive.
            </p>
          ) : (
            <div className="space-y-3.5 pt-1">
              {pipeline.map((stage) => {
                const pct = Math.round(((stage.count || 0) / totalPipelineCount) * 100);
                const barColor = PIPELINE_COLORS[stage.status] || 'bg-indigo-500';
                return (
                  <div key={stage.status} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <StatusBadge status={stage.status} />
                      <span className="font-bold text-slate-800">
                        {stage.count} <span className="font-normal text-slate-400">({pct}%)</span>
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColor} transition-all duration-300`}
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recent Job Descriptions</h2>
              <p className="text-xs text-slate-500">Active & draft roles in your workspace</p>
            </div>
            <Link to={APP_ROUTES.JOBS} className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 hover:text-indigo-700">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <LoadingSkeleton rows={3} />
          ) : recentJobs.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center rounded-xl bg-slate-50 border border-dashed border-slate-200">
              No jobs created yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 p-3.5 flex flex-wrap items-center justify-between gap-3 transition"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{job.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {job.department} · {job.location || 'Remote'} ·{' '}
                      <strong className="text-slate-700">{job.applicantsCount || 0}</strong> applicants
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={job.status} />
                    <Link
                      to={`${APP_ROUTES.RESUME_SCREENING}?jobId=${job.id}`}
                      className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                    >
                      Screen
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Row 2: Recent Candidates + Live Video Rooms & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recent Candidates</h2>
              <p className="text-xs text-slate-500">Latest portal applicants & OCR-screened profiles</p>
            </div>
            <Link to={APP_ROUTES.CANDIDATES} className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 hover:text-indigo-700">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <LoadingSkeleton rows={3} />
          ) : recentCandidates.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center rounded-xl bg-slate-50 border border-dashed border-slate-200">
              No candidates uploaded yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentCandidates.map((cand) => {
                const latestApp = cand.applications?.[0];
                return (
                  <Link
                    key={cand.id}
                    to={`/candidates/${cand.id}`}
                    className="rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 p-3 flex flex-wrap items-center justify-between gap-3 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-xl bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                        {getInitials(cand.fullName)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{cand.fullName}</p>
                        <p className="text-xs text-slate-500 truncate">{cand.currentTitle || cand.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {typeof latestApp?.aiMatchScore === 'number' && (
                        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                          {Math.round(latestApp.aiMatchScore)}% match
                        </span>
                      )}
                      {latestApp && <StatusBadge status={latestApp.status} />}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* Upcoming / Live Video Rooms */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Video className="h-4 w-4 text-emerald-600" /> Video Interview Rooms
              </h2>
              <Link to={APP_ROUTES.VIDEO_INTERVIEWS} className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1">
                Manage <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {videoRooms.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center rounded-xl bg-slate-50">
                No video interview links created yet.
              </p>
            ) : (
              <div className="space-y-2">
                {videoRooms.slice(0, 3).map((room) => (
                  <div key={room.id} className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{room.title}</p>
                      <p className="text-[11px] text-slate-500">
                        {(room.allowedEmails || []).length} emails · {(room.recordings || []).length} recordings
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <StatusBadge status={room.status} />
                      <Link
                        to={`/interview-room/${room.roomCode}`}
                        className="rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700"
                        title="Join Video Room"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Activity Timeline */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Activity className="h-4 w-4 text-indigo-600" /> Recent Activity
            </h2>
            {activities.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">No recent recruitment activity.</p>
            ) : (
              <div className="space-y-2.5">
                {activities.slice(0, 5).map((act) => (
                  <div key={act.id} className="flex items-center justify-between gap-2 text-xs border-l-2 border-indigo-200 pl-3 py-0.5">
                    <span className="font-semibold text-slate-700 truncate">
                      {act.actionType.replace(/_/g, ' ')}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 shrink-0">
                      <Clock className="h-3 w-3" />
                      {new Date(act.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
