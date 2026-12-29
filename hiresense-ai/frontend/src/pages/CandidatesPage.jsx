import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Users, Search, Eye, FileDown, ClipboardCheck } from 'lucide-react';
import { candidateApi } from '../api/candidateApi.js';
import { APPLICATION_STATUSES } from '../constants/roles.js';
import { APP_ROUTES } from '../constants/routes.js';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

export function CandidatesPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['candidates', { search, status: statusFilter }],
    queryFn: () => candidateApi.list({ search: search || undefined, status: statusFilter || undefined }),
  });

  const statusMutation = useMutation({
    mutationFn: ({ applicationId, status }) =>
      candidateApi.updateApplicationStatus(applicationId, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      showToast({ title: 'Application status updated', type: 'success' });
    },
  });

  const candidates = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Candidates</h1>
          <p className="text-sm text-slate-500">Search talent profiles, inspect resumes, and manage pipeline stages.</p>
        </div>
        <Link
          to={APP_ROUTES.RESUME_SCREENING}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Upload & Screen Resumes
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by candidate name, email, or title..."
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
        >
          <option value="">All Pipeline Stages</option>
          {Object.values(APPLICATION_STATUSES).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={5} />
      ) : candidates.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No candidates yet"
          description="Upload resumes in Resume Screening to populate candidate profiles automatically."
          action={
            <Link
              to={APP_ROUTES.RESUME_SCREENING}
              className="inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Go to Resume Screening
            </Link>
          }
        />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Candidate</th>
                <th className="px-5 py-3.5">Applied JD</th>
                <th className="px-5 py-3.5">Experience</th>
                <th className="px-5 py-3.5">AI Score</th>
                <th className="px-5 py-3.5">Stage</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {candidates.map((c) => {
                const latestApp = c.applications?.[0];
                const latestResume = c.resumes?.[0];
                return (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{c.fullName}</p>
                      <p className="text-xs text-slate-500">{c.email}</p>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-700">
                      {latestApp?.job?.title || (latestApp ? `JD ${latestApp.jobId.slice(0, 8)}` : '—')}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {c.totalExperienceYears != null ? `${c.totalExperienceYears} yrs` : '—'}
                    </td>
                    <td className="px-5 py-4">
                      {typeof latestApp?.aiMatchScore === 'number' ? (
                        <span className="font-semibold text-indigo-600">{Math.round(latestApp.aiMatchScore)}%</span>
                      ) : (
                        <span className="text-slate-400">Pending</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {latestApp ? (
                        <div className="flex items-center gap-2">
                          <StatusBadge status={latestApp.status} />
                          <select
                            aria-label={`Pipeline stage for ${c.fullName}`}
                            value={latestApp.status}
                            onChange={(e) =>
                              statusMutation.mutate({ applicationId: latestApp.id, status: e.target.value })
                            }
                            className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs"
                          >
                            {Object.values(APPLICATION_STATUSES).map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {latestApp && (
                          <Link
                            to={`${APP_ROUTES.ASSESSMENTS}?jobId=${latestApp.jobId}&candidateId=${c.id}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
                            title="Generate & Assign AI Assessment"
                          >
                            <ClipboardCheck className="h-3.5 w-3.5" /> Assign Test
                          </Link>
                        )}
                        {latestResume && (
                          <a
                            href={candidateApi.getDownloadUrl(c.id, latestResume.id)}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                            title="Download Resume"
                          >
                            <FileDown className="h-4 w-4" />
                          </a>
                        )}
                        <Link
                          to={`/candidates/${c.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-200"
                        >
                          <Eye className="h-3.5 w-3.5" /> Details
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
