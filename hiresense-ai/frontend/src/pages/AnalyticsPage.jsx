import { useQuery } from '@tanstack/react-query';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { analyticsApi } from '../api/analyticsApi.js';
import { CardSkeletonGrid } from '../components/common/LoadingSkeleton.jsx';

export function AnalyticsPage() {
  const { data: overviewRes, isLoading } = useQuery({
    queryKey: ['analytics-overview'],
    queryFn: () => analyticsApi.getOverview(),
  });
  const { data: jobsPerfRes } = useQuery({
    queryKey: ['analytics-jobs-perf'],
    queryFn: () => analyticsApi.getJobsPerformance(),
  });

  const overview = overviewRes?.data || {};
  const pipelineData = (overview.pipelineBreakdown || []).map((p) => ({
    stage: p.status,
    candidates: p.count,
  }));
  const jobsData = (jobsPerfRes?.data || []).slice(0, 8).map((j) => ({
    title: j.title.length > 18 ? `${j.title.slice(0, 18)}…` : j.title,
    applicants: j.applicantsCount,
  }));

  const aiStats = overview.aiStats || {};
  const interviewStats = overview.interviewStats || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Recruitment Analytics</h1>
        <p className="text-sm text-slate-500">Hiring funnel metrics, job performance, and AI processing telemetry.</p>
      </div>

      {isLoading ? (
        <CardSkeletonGrid count={4} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Total Applications</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{overview.kpis?.totalApplications ?? 0}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Resumes AI-Processed</p>
            <p className="mt-2 text-2xl font-bold text-indigo-600">{aiStats.totalProcessed ?? 0}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Avg AI Processing Time</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{aiStats.avgProcessingTimeMs ?? 0} ms</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Avg Interview Score</p>
            <p className="mt-2 text-2xl font-bold text-emerald-600">{interviewStats.averageScore ?? 0} / 10</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Recruitment Pipeline Funnel</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="stage" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="candidates" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Job Performance (Applicants)</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={jobsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="title" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="applicants" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
