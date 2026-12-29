import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Briefcase, Users, CheckCircle2, CalendarCheck2, Plus, ArrowRight } from 'lucide-react';
import { analyticsApi } from '../api/analyticsApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { CardSkeletonGrid, LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

export function DashboardPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['analytics-overview'],
    queryFn: () => analyticsApi.getOverview(),
  });

  const overview = data?.data || {};
  const kpis = overview.kpis || {};
  const recentJobs = overview.recentJobs || [];
  const recentCandidates = overview.recentCandidates || [];
  const pipeline = overview.pipelineBreakdown || [];
  const activities = overview.recentActivities || [];

  const statCards = [
    { label: 'Total Jobs', value: kpis.totalJobs ?? 0, icon: Briefcase, color: 'text-indigo-600 bg-indigo-50' },
    { label: 'Total Candidates', value: kpis.totalCandidates ?? 0, icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Shortlisted', value: kpis.shortlisted ?? 0, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Interviews Scheduled', value: kpis.interviewsScheduled ?? 0, icon: CalendarCheck2, color: 'text-amber-600 bg-amber-50' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Recruitment Dashboard</h1>
          <p className="text-sm text-slate-500">Overview of active hiring pipelines and AI screening.</p>
        </div>
        <div className="flex gap-3">
          <Link
            to={APP_ROUTES.RESUME_SCREENING}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Screen Resumes
          </Link>
          <Link
            to={APP_ROUTES.CREATE_JOB}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Create Job
          </Link>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          Unable to load dashboard overview. Verify backend services are running.
        </div>
      )}

      {isLoading ? (
        <CardSkeletonGrid count={4} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900">Recent Jobs</h2>
            <Link to={APP_ROUTES.JOBS} className="text-xs font-medium text-indigo-600 inline-flex items-center gap-1">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {isLoading ? (
            <LoadingSkeleton rows={3} />
          ) : recentJobs.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">No jobs created yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentJobs.map((job) => (
                <div key={job.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{job.title}</p>
                    <p className="text-xs text-slate-500">
                      {job.department} · {job.applicantsCount || 0} applicants
                    </p>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-slate-900">Recent Candidates</h2>
            <Link to={APP_ROUTES.CANDIDATES} className="text-xs font-medium text-indigo-600 inline-flex items-center gap-1">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {isLoading ? (
            <LoadingSkeleton rows={3} />
          ) : recentCandidates.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">No candidates uploaded yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentCandidates.map((cand) => {
                const latestApp = cand.applications?.[0];
                return (
                  <Link
                    key={cand.id}
                    to={`/candidates/${cand.id}`}
                    className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50/60 px-2 -mx-2 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{cand.fullName}</p>
                      <p className="text-xs text-slate-500">{cand.currentTitle || cand.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {typeof latestApp?.aiMatchScore === 'number' && (
                        <span className="text-xs font-semibold text-indigo-600">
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

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Recruitment Pipeline</h2>
          {pipeline.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">Pipeline stages will appear once applications arrive.</p>
          ) : (
            <div className="space-y-3">
              {pipeline.map((stage) => (
                <div key={stage.status} className="flex items-center justify-between">
                  <StatusBadge status={stage.status} />
                  <span className="text-sm font-semibold text-slate-900">{stage.count} candidates</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Recent Activities</h2>
          {activities.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">No recent recruitment activity.</p>
          ) : (
            <div className="space-y-3">
              {activities.slice(0, 6).map((act) => (
                <div key={act.id} className="flex items-start justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-700">{act.actionType.replace(/_/g, ' ')}</span>
                  <span className="text-slate-400">{new Date(act.createdAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
