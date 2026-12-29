import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Users,
  Search,
  Eye,
  FileDown,
  ClipboardCheck,
  Sparkles,
  UploadCloud,
  Briefcase,
  Clock,
  ChevronDown,
  Check,
  LayoutGrid,
  List,
  SlidersHorizontal,
} from 'lucide-react';
import { candidateApi } from '../api/candidateApi.js';
import { APPLICATION_STATUSES, isAdminRole } from '../constants/roles.js';
import { APP_ROUTES } from '../constants/routes.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

function CandidateActionMenu({
  candidate,
  latestApp,
  latestResume,
  onChangeStage,
  isUpdating,
  readOnlyAdmin = false,
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div className="relative inline-flex items-center gap-1.5" ref={menuRef}>
      <Link
        to={`/candidates/${candidate.id}`}
        className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-200 transition"
      >
        <Eye className="h-3.5 w-3.5" /> Details
      </Link>

      {!readOnlyAdmin && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          disabled={isUpdating}
          className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60 transition"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Actions
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      )}

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-slate-200 bg-white shadow-xl z-40 overflow-hidden text-left">
          {latestApp && (
            <div className="p-2 border-b border-slate-100">
              <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Change Pipeline Stage
              </p>
              <div className="space-y-0.5 mt-1">
                {Object.values(APPLICATION_STATUSES).map((stage) => {
                  const isCurrent = latestApp.status === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => {
                        if (!isCurrent) {
                          onChangeStage({ applicationId: latestApp.id, status: stage });
                        }
                        setOpen(false);
                      }}
                      className={`w-full flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${
                        isCurrent
                          ? 'bg-indigo-50 text-indigo-700 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{stage.replace(/_/g, ' ')}</span>
                      {isCurrent && <Check className="h-3.5 w-3.5 text-indigo-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="p-2 space-y-0.5">
            {latestApp && (
              <Link
                to={`${APP_ROUTES.ASSESSMENTS}?jobId=${latestApp.jobId}&candidateId=${candidate.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition"
              >
                <ClipboardCheck className="h-3.5 w-3.5" /> Assign AI Test
              </Link>
            )}
            {latestResume && (
              <a
                href={candidateApi.getDownloadUrl(candidate.id, latestResume.id)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                <FileDown className="h-3.5 w-3.5" /> Download Resume
              </a>
            )}
            <Link
              to={`/candidates/${candidate.id}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <Eye className="h-3.5 w-3.5" /> View Full Profile
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function CandidatesPage() {
  const { user } = useAuth();
  const readOnlyAdmin = isAdminRole(user?.role);
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [viewMode, setViewMode] = useState('table');

  const { data, isLoading } = useQuery({
    queryKey: ['candidates', { search, status: statusFilter }],
    queryFn: () => candidateApi.list({ search: search || undefined, status: statusFilter || undefined }),
  });

  const statusMutation = useMutation({
    mutationFn: ({ applicationId, status }) =>
      candidateApi.updateApplicationStatus(applicationId, { status }),
    onSuccess: (_res, vars) => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      showToast({ title: `Stage updated to ${vars.status}`, type: 'success' });
    },
    onError: (err) => {
      showToast({ title: 'Could not update stage', message: err.response?.data?.message, type: 'error' });
    },
  });

  const candidates = data?.data || [];
  const shortlistedCount = candidates.filter((c) =>
    (c.applications || []).some((a) => a.status === 'SHORTLISTED' || a.status === 'INTERVIEWING')
  ).length;
  const scores = candidates
    .map((c) => c.applications?.[0]?.aiMatchScore)
    .filter((s) => typeof s === 'number');
  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;

  const getInitials = (name) =>
    (name || 'C')
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('');

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-14 -bottom-16 h-52 w-52 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> AI Talent Pipeline
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Candidates</h1>
            <p className="text-sm text-indigo-100/85">
              Review applicants, inspect OCR-extracted resumes, manage hiring stages, and assign AI coding tests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-center min-w-[88px]">
              <p className="text-lg font-extrabold leading-none">{candidates.length}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Candidates</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-center min-w-[88px]">
              <p className="text-lg font-extrabold leading-none">{shortlistedCount}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Shortlisted</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/20 border border-emerald-300/30 px-4 py-2.5 text-center min-w-[88px]">
              <p className="text-lg font-extrabold leading-none text-emerald-200">
                {avgScore !== null ? `${avgScore}%` : '—'}
              </p>
              <p className="text-[11px] text-emerald-100 mt-1">Avg Match</p>
            </div>
            {!readOnlyAdmin ? (
              <Link
                to={APP_ROUTES.RESUME_SCREENING}
                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-500 hover:bg-indigo-400 px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-md transition"
              >
                <UploadCloud className="h-4 w-4" />
                Screen Resumes
              </Link>
            ) : (
              <span className="rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-xs font-semibold text-indigo-100">
                Admin Read-Only Oversight
              </span>
            )}
          </div>
        </div>

        {/* Integrated Search & Stage Filter Bar */}
        <div className="relative mt-6 rounded-2xl bg-white p-2.5 shadow-md text-slate-900 flex flex-wrap items-center justify-between gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by candidate name, email, or title..."
              className="w-full rounded-xl bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">All Pipeline Stages</option>
            {Object.values(APPLICATION_STATUSES).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <div className="hidden md:flex items-center gap-1 rounded-xl bg-slate-100 p-1">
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
          </div>
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={5} />
      ) : candidates.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No candidates yet"
          description={
            readOnlyAdmin
              ? 'No candidates have been uploaded or applied yet.'
              : 'Upload resumes in Resume Screening or wait for candidates to apply via the Candidate Portal.'
          }
          action={
            !readOnlyAdmin && (
              <Link
                to={APP_ROUTES.RESUME_SCREENING}
                className="inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Go to Resume Screening
              </Link>
            )
          }
        />
      ) : (
        <>
          {/* Responsive Card View (Always shown on mobile, or when Cards selected on desktop) */}
          <div className={`${viewMode === 'cards' ? 'grid' : 'grid md:hidden'} grid-cols-1 md:grid-cols-2 gap-4`}>
            {candidates.map((c) => {
              const latestApp = c.applications?.[0];
              const latestResume = c.resumes?.[0];
              return (
                <div
                  key={c.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-indigo-200 transition flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-11 w-11 rounded-xl bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                        {getInitials(c.fullName)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 truncate">{c.fullName}</p>
                        <p className="text-xs text-slate-500 truncate">{c.email}</p>
                      </div>
                    </div>
                    {latestApp && <StatusBadge status={latestApp.status} />}
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[10px] font-semibold uppercase text-slate-400">Applied JD</p>
                      <p className="font-semibold text-slate-800 truncate mt-0.5">
                        {latestApp?.job?.title || (latestApp ? `JD ${latestApp.jobId.slice(0, 8)}` : '—')}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-2.5">
                      <p className="text-[10px] font-semibold uppercase text-slate-400">Experience</p>
                      <p className="font-semibold text-slate-800 mt-0.5">
                        {c.totalExperienceYears != null ? `${c.totalExperienceYears} yrs` : '—'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-indigo-50/70 p-2.5">
                      <p className="text-[10px] font-semibold uppercase text-indigo-500">AI Match</p>
                      <p className="font-bold text-indigo-700 mt-0.5">
                        {typeof latestApp?.aiMatchScore === 'number'
                          ? `${Math.round(latestApp.aiMatchScore)}%`
                          : 'Pending'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="text-[11px] text-slate-400">
                      {c.currentTitle || 'Candidate Profile'}
                    </span>
                    <CandidateActionMenu
                      candidate={c}
                      latestApp={latestApp}
                      latestResume={latestResume}
                      onChangeStage={statusMutation.mutate}
                      isUpdating={statusMutation.isPending}
                      readOnlyAdmin={readOnlyAdmin}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table View */}
          {viewMode === 'table' && (
            <div className="hidden md:block rounded-2xl border border-slate-200 bg-white shadow-sm overflow-visible">
              <div className="overflow-x-auto overflow-y-visible">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5 rounded-tl-2xl">Candidate</th>
                      <th className="px-5 py-3.5">Applied JD</th>
                      <th className="px-5 py-3.5">Experience</th>
                      <th className="px-5 py-3.5">AI Score</th>
                      <th className="px-5 py-3.5">Stage</th>
                      <th className="px-5 py-3.5 text-right rounded-tr-2xl">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {candidates.map((c) => {
                      const latestApp = c.applications?.[0];
                      const latestResume = c.resumes?.[0];
                      return (
                        <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-9 w-9 rounded-xl bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                                {getInitials(c.fullName)}
                              </div>
                              <div>
                                <p className="font-semibold text-slate-900">{c.fullName}</p>
                                <p className="text-xs text-slate-500">{c.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-xs text-slate-700">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                              {latestApp?.job?.title || (latestApp ? `JD ${latestApp.jobId.slice(0, 8)}` : '—')}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-slate-600 text-xs">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-slate-400" />
                              {c.totalExperienceYears != null ? `${c.totalExperienceYears} yrs` : '—'}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            {typeof latestApp?.aiMatchScore === 'number' ? (
                              <span className="inline-flex items-center rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                                {Math.round(latestApp.aiMatchScore)}%
                              </span>
                            ) : (
                              <span className="text-xs text-slate-400">Pending</span>
                            )}
                          </td>
                          <td className="px-5 py-4">
                            {latestApp ? <StatusBadge status={latestApp.status} /> : '—'}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <CandidateActionMenu
                              candidate={c}
                              latestApp={latestApp}
                              latestResume={latestResume}
                              onChangeStage={statusMutation.mutate}
                              isUpdating={statusMutation.isPending}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
