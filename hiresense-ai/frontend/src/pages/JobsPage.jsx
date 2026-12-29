import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Briefcase,
  Plus,
  Search,
  Pencil,
  Trash2,
  Sparkles,
  MapPin,
  Clock,
  Users,
  DollarSign,
  ClipboardCheck,
  LayoutGrid,
  List,
} from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { JOB_STATUSES, isAdminRole } from '../constants/roles.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

export function JobsPage() {
  const { user } = useAuth();
  const readOnlyAdmin = isAdminRole(user?.role);
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [viewMode, setViewMode] = useState('cards');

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
  const publishedCount = jobs.filter((j) => j.status === 'PUBLISHED').length;
  const totalApplicants = jobs.reduce((sum, j) => sum + (j.applicantsCount || 0), 0);

  const formatSalary = (salary) => {
    if (!salary || (!salary.min && !salary.max)) return null;
    const cur = salary.currency || 'USD';
    if (salary.min && salary.max) return `${cur} ${salary.min.toLocaleString()} - ${salary.max.toLocaleString()}`;
    if (salary.min) return `From ${cur} ${salary.min.toLocaleString()}`;
    return `Up to ${cur} ${salary.max.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-14 -bottom-16 h-52 w-52 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> AI-Powered JD Management
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Job Descriptions</h1>
            <p className="text-sm text-indigo-100/85">
              Create detailed JDs, publish roles directly to the Candidate Portal, screen resumes, and assign AI tests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-center min-w-[84px]">
              <p className="text-lg font-extrabold leading-none">{jobs.length}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Total JDs</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/20 border border-emerald-300/30 px-4 py-2.5 text-center min-w-[84px]">
              <p className="text-lg font-extrabold leading-none text-emerald-200">{publishedCount}</p>
              <p className="text-[11px] text-emerald-100 mt-1">Published</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-center min-w-[84px]">
              <p className="text-lg font-extrabold leading-none">{totalApplicants}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Applicants</p>
            </div>
            {!readOnlyAdmin ? (
              <Link
                to={APP_ROUTES.CREATE_JOB}
                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-500 hover:bg-indigo-400 px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-950/40 transition"
              >
                <Plus className="h-4 w-4" />
                Create Job
              </Link>
            ) : (
              <span className="rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-xs font-semibold text-indigo-100">
                Admin Read-Only Oversight
              </span>
            )}
          </div>
        </div>

        {/* Integrated Filter Bar */}
        <div className="relative mt-6 rounded-2xl bg-white p-2.5 shadow-md text-slate-900 flex flex-wrap items-center justify-between gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search job title, department, or location..."
              className="w-full rounded-xl bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setStatusFilter('')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                statusFilter === '' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All
            </button>
            {Object.values(JOB_STATUSES).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === s ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s.replace(/_/g, ' ')}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              title="Card View"
              className={`rounded-lg p-1.5 transition ${
                viewMode === 'cards' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              title="Table View"
              className={`rounded-lg p-1.5 transition ${
                viewMode === 'table' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingSkeleton rows={5} />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No jobs found"
          description={
            readOnlyAdmin
              ? 'Your HR recruiters have not created any job openings yet.'
              : 'Create your first job opening with optional AI description generation.'
          }
          action={
            !readOnlyAdmin && (
              <Link
                to={APP_ROUTES.CREATE_JOB}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" /> Create Job
              </Link>
            )
          }
        />
      ) : viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {jobs.map((job) => {
            const salary = formatSalary(job.salaryRange);
            const extraSkills = Math.max(0, (job.skills?.length || 0) - 5);

            return (
              <div
                key={job.id}
                className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm hover:shadow-lg hover:border-indigo-300 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="inline-block rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 mb-1">
                        {job.department}
                      </span>
                      <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors truncate">
                        {job.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <StatusBadge status={job.status} />
                      {!readOnlyAdmin && (
                        <select
                          aria-label={`Change status for ${job.title}`}
                          value={job.status}
                          onChange={(e) => statusMutation.mutate({ jobId: job.id, status: e.target.value })}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1 text-[11px] font-medium text-slate-700"
                        >
                          {Object.values(JOB_STATUSES).map((s) => (
                            <option key={s} value={s}>
                              {s.replace(/_/g, ' ')}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" /> {job.location} ({job.workMode})
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 font-medium">
                      <Clock className="h-3.5 w-3.5 text-slate-500" /> {job.minExperienceYears}
                      {job.maxExperienceYears ? `-${job.maxExperienceYears}` : '+'} yrs
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 font-medium">
                      {job.employmentType.replace(/_/g, ' ')}
                    </span>
                    {salary && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-emerald-700 font-semibold">
                        <DollarSign className="h-3.5 w-3.5" /> {salary}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{job.description}</p>

                  {job.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {job.skills.slice(0, 5).map((s) => (
                        <span
                          key={s.id}
                          className="rounded-lg bg-indigo-50/80 border border-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700"
                        >
                          {s.skillName}
                        </span>
                      ))}
                      {extraSkills > 0 && (
                        <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          +{extraSkills} more
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    <Users className="h-3.5 w-3.5 text-indigo-600" /> {job.applicantsCount || 0} applicants
                  </span>

                  {!readOnlyAdmin && (
                    <div className="flex items-center gap-1.5">
                      <Link
                        to={`${APP_ROUTES.RESUME_SCREENING}?jobId=${job.id}`}
                        className="inline-flex items-center gap-1 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        <Sparkles className="h-3.5 w-3.5" /> Screen
                      </Link>
                      <Link
                        to={`${APP_ROUTES.ASSESSMENTS}?jobId=${job.id}`}
                        className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" /> Test
                      </Link>
                      <Link
                        to={`/jobs/${job.id}/edit`}
                        className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
                        title="Edit Job"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteMutation.mutate(job.id)}
                        className="p-2 rounded-xl border border-slate-200 text-rose-600 hover:bg-rose-50"
                        title="Delete Job"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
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
                      {!readOnlyAdmin && (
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
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {readOnlyAdmin ? (
                      <span className="text-xs text-slate-400">Read-only</span>
                    ) : (
                      <div className="inline-flex items-center gap-2">
                        <Link
                          to={`${APP_ROUTES.RESUME_SCREENING}?jobId=${job.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
                        >
                          <Sparkles className="h-3.5 w-3.5" /> Screen
                        </Link>
                        <Link
                          to={`${APP_ROUTES.ASSESSMENTS}?jobId=${job.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
                        >
                          <ClipboardCheck className="h-3.5 w-3.5" /> Test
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
                    )}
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
