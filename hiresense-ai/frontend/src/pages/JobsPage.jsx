import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Briefcase, Plus, Search, Pencil, Trash2, Sparkles } from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { JOB_STATUSES } from '../constants/roles.js';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

export function JobsPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['jobs', { search, status: statusFilter }],
    queryFn: () => jobApi.list({ search: search || undefined, status: statusFilter || undefined }),
  });

  const statusMutation = useMutation({
    mutationFn: ({ jobId, status }) => jobApi.updateStatus(jobId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      showToast({ title: 'Job status updated', type: 'success' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (jobId) => jobApi.remove(jobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      showToast({ title: 'Job deleted', type: 'info' });
    },
  });

  const jobs = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Jobs</h1>
          <p className="text-sm text-slate-500">Manage open positions, skills requirements, and publishing status.</p>
        </div>
        <Link
          to={APP_ROUTES.CREATE_JOB}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          Create Job
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search job title, department, or location..."
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
        >
          <option value="">All Statuses</option>
          {Object.values(JOB_STATUSES).map((s) => (
            <option key={s} value={s}>
              {s.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={5} />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No jobs found"
          description="Create your first job opening with optional AI description generation."
          action={
            <Link
              to={APP_ROUTES.CREATE_JOB}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" /> Create Job
            </Link>
          }
        />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Job Title</th>
                <th className="px-5 py-3.5">Department</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Applicants</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{job.title}</p>
                    <p className="text-xs text-slate-500">
                      {job.employmentType.replace(/_/g, ' ')} · {job.minExperienceYears}+ yrs
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{job.department}</td>
                  <td className="px-5 py-4 text-slate-600">{job.location}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{job.applicantsCount || 0}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={job.status} />
                      <select
                        aria-label={`Change status for ${job.title}`}
                        value={job.status}
                        onChange={(e) => statusMutation.mutate({ jobId: job.id, status: e.target.value })}
                        className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-600"
                      >
                        {Object.values(JOB_STATUSES).map((s) => (
                          <option key={s} value={s}>
                            {s.replace(/_/g, ' ')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        to={`${APP_ROUTES.RESUME_SCREENING}?jobId=${job.id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
                      >
                        <Sparkles className="h-3.5 w-3.5" /> Screen
                      </Link>
                      <Link
                        to={`/jobs/${job.id}/edit`}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                        title="Edit Job"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteMutation.mutate(job.id)}
                        className="p-1.5 rounded-lg border border-slate-200 text-rose-600 hover:bg-rose-50"
                        title="Delete Job"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
