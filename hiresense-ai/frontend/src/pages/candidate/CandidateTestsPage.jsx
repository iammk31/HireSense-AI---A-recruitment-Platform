import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Code2,
  Clock,
  ClipboardCheck,
  PlayCircle,
  CheckCircle2,
  Sparkles,
  Award,
  Terminal,
  Building2,
  ArrowRight,
  Search,
} from 'lucide-react';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export function CandidateTestsPage() {
  const [filterTab, setFilterTab] = useState('ALL');
  const [search, setSearch] = useState('');

  const { data: res, isLoading } = useQuery({
    queryKey: ['portal-assessments'],
    queryFn: () => aiInterviewApi.listPortalAssessments(),
    refetchInterval: 15000,
  });

  const assessments = res?.data || [];
  const pendingTests = assessments.filter((t) => t.status === 'ASSIGNED' || t.status === 'IN_PROGRESS');
  const completedTests = assessments.filter((t) => t.status === 'EVALUATED' || t.status === 'SUBMITTED');

  const evaluatedScores = completedTests
    .map((t) => t.totalScore)
    .filter((s) => typeof s === 'number');
  const avgScore =
    evaluatedScores.length > 0
      ? Math.round(evaluatedScores.reduce((a, b) => a + b, 0) / evaluatedScores.length)
      : null;

  const filtered = assessments.filter((t) => {
    const isPending = t.status === 'ASSIGNED' || t.status === 'IN_PROGRESS';
    const isDone = t.status === 'EVALUATED' || t.status === 'SUBMITTED';
    if (filterTab === 'PENDING' && !isPending) return false;
    if (filterTab === 'COMPLETED' && !isDone) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchTitle = t.title?.toLowerCase().includes(q);
      const matchJob = t.job?.title?.toLowerCase().includes(q);
      const matchCompany = t.job?.company?.name?.toLowerCase().includes(q);
      return matchTitle || matchJob || matchCompany;
    }
    return true;
  });

  const renderCard = (test) => {
    const isDone = test.status === 'EVALUATED' || test.status === 'SUBMITTED';
    const isInProgress = test.status === 'IN_PROGRESS';
    const score = typeof test.totalScore === 'number' ? Math.round(test.totalScore) : null;

    return (
      <div
        key={test.id}
        className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm hover:shadow-lg hover:border-indigo-300 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                  isDone
                    ? 'bg-emerald-600 text-white'
                    : isInProgress
                    ? 'bg-amber-500 text-white'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                {isDone ? <Award className="h-5 w-5" /> : <Code2 className="h-5 w-5" />}
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors truncate">
                  {test.title}
                </h3>
                <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <span className="font-medium text-slate-700 truncate">
                    {test.job?.company?.name || 'Hiring Company'}
                  </span>
                  <span>·</span>
                  <span className="truncate">{test.job?.title || 'Target Role'}</span>
                </p>
              </div>
            </div>
            <StatusBadge status={test.status} />
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 flex items-center gap-2">
              <Clock className="h-4 w-4 text-indigo-600 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Duration</p>
                <p className="font-bold text-slate-800">{test.durationMinutes} min</p>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-violet-600 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">MCQs</p>
                <p className="font-bold text-slate-800">{test.mcqCount} Qs</p>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 flex items-center gap-2">
              <Terminal className="h-4 w-4 text-emerald-600 shrink-0" />
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-semibold">Coding</p>
                <p className="font-bold text-slate-800">{test.codingCount} Tasks</p>
              </div>
            </div>
          </div>

          {isDone && score !== null ? (
            <div className="rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-900">Overall Score</span>
                <span className="text-base font-extrabold text-emerald-700">{test.totalScore}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-emerald-200/70 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-emerald-800 font-medium">
                <span>MCQ: {test.mcqScore ?? '—'}%</span>
                <span>Coding: {test.codingScore ?? '—'}%</span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-indigo-50/70 border border-indigo-100 px-3.5 py-2.5 text-xs text-indigo-800 flex items-center justify-between">
              <span className="font-medium">Difficulty: {test.difficulty || 'MEDIUM'}</span>
              <span className="text-[11px] font-semibold text-indigo-600">
                {Array.isArray(test.allowedLanguages) ? test.allowedLanguages.length : 12} Compilers Enabled
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-[11px] text-slate-400">
            Assigned {new Date(test.createdAt).toLocaleDateString()}
          </span>
          <Link
            to={`/candidate/tests/${test.id}`}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-sm transition ${
              isDone
                ? 'bg-slate-900 hover:bg-slate-800'
                : isInProgress
                ? 'bg-amber-600 hover:bg-amber-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isDone ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" /> View Results
              </>
            ) : (
              <>
                <PlayCircle className="h-3.5 w-3.5" />{' '}
                {isInProgress ? 'Continue Assessment' : 'Start Assessment'}
              </>
            )}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-14 -bottom-16 h-52 w-52 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />

        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> AI-Powered Assessments · 12 Live Compilers
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Technical Assessments & Coding Lab
            </h1>
            <p className="text-sm text-indigo-100/85">
              Complete timed MCQs and solve real coding challenges in Python, JavaScript, TypeScript, C, C++, Java, Go, Rust, and more.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 backdrop-blur text-center min-w-[92px]">
              <p className="text-lg font-extrabold leading-none">{pendingTests.length}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Pending</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 backdrop-blur text-center min-w-[92px]">
              <p className="text-lg font-extrabold leading-none">{completedTests.length}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Completed</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/20 border border-emerald-300/30 px-4 py-2.5 backdrop-blur text-center min-w-[92px]">
              <p className="text-lg font-extrabold leading-none text-emerald-200">
                {avgScore !== null ? `${avgScore}%` : '—'}
              </p>
              <p className="text-[11px] text-emerald-100 mt-1">Avg Score</p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="relative mt-6 rounded-2xl bg-white p-2.5 shadow-md text-slate-900 flex flex-wrap items-center justify-between gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search assessment, JD title, or company..."
              className="w-full rounded-xl bg-slate-50 border border-slate-200 pl-9 pr-3 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            {[
              { id: 'ALL', label: `All (${assessments.length})` },
              { id: 'PENDING', label: `Pending (${pendingTests.length})` },
              { id: 'COMPLETED', label: `Completed (${completedTests.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTab(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filterTab === tab.id
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Code2}
          title={assessments.length === 0 ? 'No assessments assigned yet' : 'No assessments match this filter'}
          description={
            assessments.length === 0
              ? 'Once HR generates and assigns an AI test for one of your Applied JDs, it will appear right here.'
              : 'Try switching tabs or clearing your search.'
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">{filtered.map(renderCard)}</div>
      )}
    </div>
  );
}
