import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  Users,
  UserCheck,
  Briefcase,
  FileText,
  ClipboardCheck,
  Bot,
  Video,
  CheckCircle2,
  UserPlus,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  TrendingUp,
} from 'lucide-react';
import { analyticsApi } from '../api/analyticsApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { APP_ROUTES } from '../constants/routes.js';
import { CardSkeletonGrid, LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

const PIPELINE_COLORS = {
  APPLIED: { bar: 'bg-slate-500', hex: '#64748b' },
  SCREENING: { bar: 'bg-indigo-500', hex: '#6366f1' },
  SHORTLISTED: { bar: 'bg-emerald-500', hex: '#10b981' },
  INTERVIEWING: { bar: 'bg-blue-500', hex: '#3b82f6' },
  OFFER: { bar: 'bg-purple-500', hex: '#8b5cf6' },
  HIRED: { bar: 'bg-teal-500', hex: '#14b8a6' },
  REJECTED: { bar: 'bg-rose-500', hex: '#f43f5e' },
};

function CustomChartTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur px-3.5 py-2.5 shadow-xl text-xs">
      {label && <p className="font-bold text-slate-900 mb-1.5 border-b border-slate-100 pb-1">{label}</p>}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-600 font-medium">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: entry.color || entry.fill }}
              />
              {entry.name}
            </span>
            <span className="font-bold text-slate-900">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminDashboardPage() {
  const { user } = useAuth();

  const { data: res, isLoading, error } = useQuery({
    queryKey: ['admin-summary'],
    queryFn: () => analyticsApi.getAdminSummary(),
    refetchInterval: 20000,
  });

  const summary = res?.data || {};
  const hrSummary = summary.hrSummary || {};
  const hrTeam = summary.hrTeam || [];
  const jobMetrics = summary.jobMetrics || {};
  const candidateMetrics = summary.candidateMetrics || {};
  const interviewMetrics = summary.interviewMetrics || {};
  const aiResumeMetrics = summary.aiResumeMetrics || {};

  const pipeline = candidateMetrics.pipelineBreakdown || [];
  const totalPipelineCount = pipeline.reduce((sum, s) => sum + (s.count || 0), 0);

  const metricCards = [
    {
      label: 'HR Team Members',
      value: hrSummary.totalHrs ?? 0,
      sub: `${hrSummary.recruitersCount ?? 0} Recruiters · ${hrSummary.interviewersCount ?? 0} Interviewers · ${hrSummary.adminsCount ?? 0} Admins`,
      icon: UserCheck,
      tone: 'from-indigo-600 to-violet-600 text-white',
      to: APP_ROUTES.TEAM,
    },
    {
      label: 'Total Job Descriptions',
      value: jobMetrics.totalJobs ?? 0,
      sub: `${jobMetrics.publishedJobs ?? 0} published · ${jobMetrics.draftJobs ?? 0} draft · ${jobMetrics.closedJobs ?? 0} closed`,
      icon: Briefcase,
      tone: 'from-sky-500 to-blue-600 text-white',
      to: APP_ROUTES.JOBS,
    },
    {
      label: 'Total Candidates',
      value: candidateMetrics.totalCandidates ?? 0,
      sub: `${candidateMetrics.totalApplications ?? 0} applications submitted`,
      icon: Users,
      tone: 'from-emerald-500 to-teal-600 text-white',
      to: APP_ROUTES.CANDIDATES,
    },
    {
      label: 'Shortlisted Candidates',
      value: candidateMetrics.shortlistedCount ?? 0,
      sub: `${candidateMetrics.resumesProcessed ?? 0} resumes OCR-parsed · ${candidateMetrics.resumesPending ?? 0} pending`,
      icon: CheckCircle2,
      tone: 'from-teal-500 to-emerald-600 text-white',
      to: APP_ROUTES.CANDIDATES,
    },
    {
      label: 'AI Coding Assessments',
      value: interviewMetrics.totalAssessments ?? 0,
      sub: `${interviewMetrics.evaluatedAssessments ?? 0} evaluated (avg ${interviewMetrics.avgAssessmentScore ?? 0}%) · ${interviewMetrics.assignedAssessments ?? 0} active`,
      icon: ClipboardCheck,
      tone: 'from-amber-500 to-orange-600 text-white',
      to: APP_ROUTES.ANALYTICS,
    },
    {
      label: 'AI Bot Interviews',
      value: interviewMetrics.totalInterviews ?? 0,
      sub: `${interviewMetrics.evaluatedCount ?? 0} evaluated (avg ${interviewMetrics.averageScore ?? 0}/10) · ${interviewMetrics.scheduledCount ?? 0} active`,
      icon: Bot,
      tone: 'from-purple-600 to-indigo-600 text-white',
      to: APP_ROUTES.ANALYTICS,
    },
    {
      label: 'Video Interview Rooms',
      value: interviewMetrics.totalVideoRooms ?? 0,
      sub: `${interviewMetrics.liveVideoRooms ?? 0} live · ${interviewMetrics.endedVideoRooms ?? 0} ended · ${interviewMetrics.totalRecordings ?? 0} recordings`,
      icon: Video,
      tone: 'from-rose-500 to-pink-600 text-white',
      to: APP_ROUTES.ANALYTICS,
    },
    {
      label: 'AI Resume Processing',
      value: aiResumeMetrics.totalProcessed ?? 0,
      sub: `${aiResumeMetrics.avgProcessingTimeMs ?? 0} ms avg · ${aiResumeMetrics.failedJobs ?? 0} failed`,
      icon: FileText,
      tone: 'from-slate-700 to-slate-900 text-white',
      to: APP_ROUTES.ANALYTICS,
    },
  ];

  const recentJobs = jobMetrics.recentJobs || [];
  const recentCandidates = candidateMetrics.recentCandidates || [];
  const recentActivities = candidateMetrics.recentActivities || [];

  // Real Chart Datasets
  const hrChartData = hrTeam.map((hr) => ({
    name: hr.fullName.length > 14 ? `${hr.fullName.split(' ')[0]}` : hr.fullName,
    JDs: hr.jobsCreated || 0,
    Tests: hr.assessmentsAssigned || 0,
    Interviews: hr.aiInterviewsCreated || 0,
    VideoRooms: hr.videoRoomsCreated || 0,
    Applicants: hr.totalApplicantsOnJobs || 0,
  }));

  const pipelineChartData = pipeline.map((p) => ({
    name: p.status,
    value: p.count || 0,
    color: PIPELINE_COLORS[p.status]?.hex || '#6366f1',
  }));

  const jobsAreaChartData = [...recentJobs]
    .reverse()
    .map((j) => ({
      name: j.title.length > 16 ? `${j.title.slice(0, 16)}…` : j.title,
      Applicants: j.applicantsCount || 0,
    }));

  const operationsBreakdownData = [
    {
      stage: 'OCR Resumes',
      Completed: candidateMetrics.resumesProcessed ?? 0,
      Active: (candidateMetrics.resumesPending ?? 0) + (candidateMetrics.resumesFailed ?? 0),
    },
    {
      stage: 'AI Tests',
      Completed: interviewMetrics.evaluatedAssessments ?? 0,
      Active: interviewMetrics.assignedAssessments ?? 0,
    },
    {
      stage: 'AI Interviews',
      Completed: interviewMetrics.evaluatedCount ?? 0,
      Active: interviewMetrics.scheduledCount ?? 0,
    },
    {
      stage: 'Video Rooms',
      Completed: interviewMetrics.endedVideoRooms ?? 0,
      Active: Math.max(
        0,
        (interviewMetrics.totalVideoRooms ?? 0) - (interviewMetrics.endedVideoRooms ?? 0)
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Admin Executive Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute -right-16 -top-16 h-60 w-60 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-20 h-60 w-60 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-amber-200">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
              Company Admin Control Center · Organization Oversight
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, {user?.firstName || 'Admin'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Create &amp; manage multiple HR recruiters and monitor all organization-wide HR productivity, job
              openings, candidate counts, assessments, AI interviews, and video recordings in real time.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to={APP_ROUTES.TEAM}
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-500 hover:bg-indigo-400 px-5 py-3 text-sm font-bold text-white shadow-lg transition"
            >
              <UserPlus className="h-4 w-4" /> Create &amp; Manage HRs
            </Link>
            <Link
              to={APP_ROUTES.ANALYTICS}
              className="inline-flex items-center gap-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 px-4 py-3 text-sm font-semibold text-white transition"
            >
              <Sparkles className="h-4 w-4" /> Full Analytics
            </Link>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          Unable to load Admin Summary metrics. Verify backend services are running.
        </div>
      )}

      {/* 8 Complete "How Much, How Many" KPI Cards */}
      {isLoading ? (
        <CardSkeletonGrid count={8} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {metricCards.map(({ label, value, sub, icon: Icon, tone, to }) => (
            <Link
              key={label}
              to={to}
              className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm hover:shadow-lg hover:border-indigo-300 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
                  <p className="mt-2 text-3xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {value}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500 leading-snug">{sub}</p>
                </div>
                <div
                  className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${tone} flex items-center justify-center shadow-sm shrink-0`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Interactive Analytics Charts Row 1: HR Team Output + Candidate Pipeline Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-indigo-600" /> HR Team Activity Comparison
              </h2>
              <p className="text-xs text-slate-500">
                Live breakdown of JDs created, AI tests, AI interviews, video rooms &amp; applicants per member
              </p>
            </div>
          </div>

          {isLoading ? (
            <LoadingSkeleton rows={5} />
          ) : hrChartData.length === 0 ? (
            <div className="h-72 flex items-center justify-center text-sm text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              No HR team members to chart yet.
            </div>
          ) : (
            <div className="h-72 sm:h-80 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hrChartData} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomChartTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                  <Bar dataKey="JDs" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={28} />
                  <Bar dataKey="Applicants" fill="#0ea5e9" radius={[6, 6, 0, 0]} maxBarSize={28} />
                  <Bar dataKey="Tests" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={28} />
                  <Bar dataKey="Interviews" fill="#8b5cf6" radius={[6, 6, 0, 0]} maxBarSize={28} />
                  <Bar dataKey="VideoRooms" fill="#f59e0b" radius={[6, 6, 0, 0]} maxBarSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <PieChartIcon className="h-4 w-4 text-emerald-600" /> Candidate Stage Distribution
              </h2>
              <p className="text-xs text-slate-500">Live share of applications across hiring stages</p>
            </div>
            <Link
              to={APP_ROUTES.CANDIDATES}
              className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 hover:text-indigo-700"
            >
              Details <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <LoadingSkeleton rows={5} />
          ) : pipelineChartData.length === 0 ? (
            <div className="h-72 flex items-center justify-center text-sm text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              No candidate applications recorded yet.
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between gap-3">
              <div className="relative h-56 sm:h-60 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pipelineChartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius="56%"
                      outerRadius="84%"
                      paddingAngle={3}
                      stroke="none"
                    >
                      {pipelineChartData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomChartTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-extrabold text-slate-900">{totalPipelineCount}</span>
                  <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                    Applications
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                {pipelineChartData.map((item) => {
                  const pct = totalPipelineCount > 0 ? Math.round((item.value / totalPipelineCount) * 100) : 0;
                  return (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs"
                    >
                      <span className="flex items-center gap-1.5 font-medium text-slate-700 truncate">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.name}
                      </span>
                      <span className="font-bold text-slate-900 shrink-0">
                        {item.value} ({pct}%)
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Analytics Charts Row 2: Applicants by Job + AI/Assessment Completion */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-sky-600" /> Applicants Trend Across JDs
              </h2>
              <p className="text-xs text-slate-500">
                Applicant volume per active job description ({jobMetrics.publishedJobs ?? 0} published ·{' '}
                {jobMetrics.draftJobs ?? 0} draft · {jobMetrics.closedJobs ?? 0} closed)
              </p>
            </div>
            <Link
              to={APP_ROUTES.JOBS}
              className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 hover:text-indigo-700"
            >
              All JDs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <LoadingSkeleton rows={4} />
          ) : jobsAreaChartData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-sm text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              No JDs created yet.
            </div>
          ) : (
            <div className="h-64 sm:h-72 w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={jobsAreaChartData} margin={{ top: 10, right: 12, left: -12, bottom: 4 }}>
                  <defs>
                    <linearGradient id="adminApplicantsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="Applicants"
                    stroke="#0284c7"
                    strokeWidth={2.5}
                    fill="url(#adminApplicantsFill)"
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-purple-600" /> AI Screening, Tests &amp; Interview Volume
              </h2>
              <p className="text-xs text-slate-500">
                Completed/evaluated vs active workflows across OCR resumes, coding tests, AI bot &amp; video calls
              </p>
            </div>
          </div>

          {isLoading ? (
            <LoadingSkeleton rows={4} />
          ) : (
            <div className="space-y-3">
              <div className="h-56 sm:h-60 w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={operationsBreakdownData}
                    margin={{ top: 8, right: 12, left: -12, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                    <XAxis dataKey="stage" tick={{ fontSize: 11, fill: '#475569' }} axisLine={false} tickLine={false} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomChartTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar
                      dataKey="Completed"
                      name="Completed / Evaluated"
                      stackId="ops"
                      fill="#10b981"
                      radius={[0, 0, 0, 0]}
                      maxBarSize={42}
                    />
                    <Bar
                      dataKey="Active"
                      name="Active / Pending"
                      stackId="ops"
                      fill="#6366f1"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={42}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center text-xs pt-1">
                <div className="rounded-xl bg-indigo-50 border border-indigo-100 px-3 py-2">
                  <p className="text-slate-500 font-medium">Avg Test Score</p>
                  <p className="text-sm font-extrabold text-indigo-700">
                    {interviewMetrics.avgAssessmentScore ?? 0}%
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-100 px-3 py-2">
                  <p className="text-slate-500 font-medium">Avg Bot Rubric</p>
                  <p className="text-sm font-extrabold text-emerald-700">
                    {interviewMetrics.averageScore ?? 0} / 10
                  </p>
                </div>
                <div className="rounded-xl bg-amber-50 border border-amber-100 px-3 py-2">
                  <p className="text-slate-500 font-medium">Video Recordings</p>
                  <p className="text-sm font-extrabold text-amber-700">
                    {interviewMetrics.totalRecordings ?? 0} files
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Per-HR Activity & Productivity Matrix */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              HR Team &amp; Recruiter Activity Breakdown ({hrTeam.length})
            </h2>
            <p className="text-xs text-slate-500">
              Exact count of JDs created, candidate applications reached, AI assessments, AI interviews, and
              video calls per HR team member.
            </p>
          </div>
          <Link
            to={APP_ROUTES.TEAM}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
          >
            <UserPlus className="h-3.5 w-3.5" /> Add HR Recruiter
          </Link>
        </div>

        {isLoading ? (
          <div className="p-6">
            <LoadingSkeleton rows={4} />
          </div>
        ) : hrTeam.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            No HR accounts created yet. Create your first HR Recruiter in Team Management.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">HR / Member</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5 text-center">JDs Created</th>
                  <th className="px-5 py-3.5 text-center">Published JDs</th>
                  <th className="px-5 py-3.5 text-center">Applicants</th>
                  <th className="px-5 py-3.5 text-center">AI Tests</th>
                  <th className="px-5 py-3.5 text-center">AI Interviews</th>
                  <th className="px-5 py-3.5 text-center">Video Rooms</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {hrTeam.map((hr) => (
                  <tr key={hr.memberId || hr.userId} className="hover:bg-slate-50/80">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-slate-900">{hr.fullName}</p>
                      <p className="text-xs text-slate-500">{hr.email}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          hr.role === 'COMPANY_ADMIN' || hr.role === 'SUPER_ADMIN'
                            ? 'bg-slate-900 text-white'
                            : hr.role === 'RECRUITER'
                            ? 'bg-indigo-100 text-indigo-700'
                            : 'bg-sky-100 text-sky-700'
                        }`}
                      >
                        {hr.role.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center font-bold text-slate-800">{hr.jobsCreated}</td>
                    <td className="px-5 py-3.5 text-center font-semibold text-emerald-700">
                      {hr.publishedJobs}
                    </td>
                    <td className="px-5 py-3.5 text-center font-semibold text-indigo-700">
                      {hr.totalApplicantsOnJobs}
                    </td>
                    <td className="px-5 py-3.5 text-center font-semibold text-slate-700">
                      {hr.assessmentsAssigned}
                    </td>
                    <td className="px-5 py-3.5 text-center font-semibold text-slate-700">
                      {hr.aiInterviewsCreated}
                    </td>
                    <td className="px-5 py-3.5 text-center font-semibold text-slate-700">
                      {hr.videoRoomsCreated}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={hr.status || 'ACTIVE'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent JDs, Candidates & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recent JDs Created by HR</h2>
              <p className="text-xs text-slate-500">Latest job openings, creators, and applicants</p>
            </div>
            <Link
              to={APP_ROUTES.JOBS}
              className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 hover:text-indigo-700"
            >
              All JDs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentJobs.length === 0 ? (
            <p className="text-sm text-slate-500 py-8 text-center">No jobs created yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 uppercase text-slate-500">
                  <tr>
                    <th className="px-3 py-2.5">Job Title</th>
                    <th className="px-3 py-2.5">HR</th>
                    <th className="px-3 py-2.5 text-center">Apps</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentJobs.map((j) => (
                    <tr key={j.id} className="hover:bg-slate-50">
                      <td className="px-3 py-2.5">
                        <p className="font-bold text-slate-900">{j.title}</p>
                        <p className="text-slate-400">
                          {j.department} · {j.location}
                        </p>
                      </td>
                      <td className="px-3 py-2.5 text-slate-700 font-medium">{j.createdByName}</td>
                      <td className="px-3 py-2.5 text-center font-bold text-indigo-700">
                        {j.applicantsCount || 0}
                      </td>
                      <td className="px-3 py-2.5">
                        <StatusBadge status={j.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recent Candidates</h2>
              <p className="text-xs text-slate-500">Latest applicants &amp; OCR status</p>
            </div>
            <Link
              to={APP_ROUTES.CANDIDATES}
              className="text-xs font-semibold text-indigo-600 inline-flex items-center gap-1 hover:text-indigo-700"
            >
              All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentCandidates.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">No candidates yet.</p>
          ) : (
            <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto pr-1">
              {recentCandidates.map((c) => {
                const app = c.applications?.[0];
                const ocr = c.resumes?.[0]?.parsingStatus || app?.resume?.parsingStatus || 'PENDING';
                return (
                  <Link
                    key={c.id}
                    to={`/candidates/${c.id}`}
                    className="py-2.5 flex flex-col gap-1.5 hover:bg-slate-50/70 px-2 rounded-xl transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-900 truncate">{c.fullName}</p>
                      {app && <StatusBadge status={app.status} />}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="truncate">{c.email}</span>
                      <span className="shrink-0 font-medium text-indigo-700">
                        OCR: {ocr}
                        {typeof app?.aiMatchScore === 'number'
                          ? ` · ${Math.round(app.aiMatchScore)}%`
                          : ''}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Activity Feed</h2>
              <p className="text-xs text-slate-500">Latest events</p>
            </div>
            <Activity className="h-4 w-4 text-slate-400" />
          </div>

          {recentActivities.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">No recent activity logged.</p>
          ) : (
            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {recentActivities.map((act) => (
                <div
                  key={act.id}
                  className="rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2 text-xs"
                >
                  <p className="font-semibold text-slate-800">{act.description || act.action}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {new Date(act.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
