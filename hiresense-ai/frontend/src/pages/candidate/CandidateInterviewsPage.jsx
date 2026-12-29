import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Bot,
  PlayCircle,
  Award,
  Building2,
  ArrowRight,
  Search,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Clock,
} from 'lucide-react';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export function CandidateInterviewsPage() {
  const [filterTab, setFilterTab] = useState('ALL');
  const [search, setSearch] = useState('');

  const { data: res, isLoading } = useQuery({
    queryKey: ['portal-interviews'],
    queryFn: () => aiInterviewApi.listPortalInterviews(),
    refetchInterval: 15000,
  });

  const interviews = res?.data || [];
  const pending = interviews.filter((i) => i.status === 'SCHEDULED' || i.status === 'IN_PROGRESS');
  const completed = interviews.filter(
    (i) => i.status === 'COMPLETED' || i.status === 'EVALUATED' || i.status === 'ABANDONED'
  );

  const evaluatedScores = completed
    .map((i) => i.report?.averageScore)
    .filter((s) => typeof s === 'number');
  const avgScore =
    evaluatedScores.length > 0
      ? (evaluatedScores.reduce((a, b) => a + b, 0) / evaluatedScores.length).toFixed(1)
      : null;

  const filtered = interviews.filter((iv) => {
    const isPending = iv.status === 'SCHEDULED' || iv.status === 'IN_PROGRESS';
    const isDone = iv.status === 'COMPLETED' || iv.status === 'EVALUATED' || iv.status === 'ABANDONED';
    if (filterTab === 'PENDING' && !isPending) return false;
    if (filterTab === 'COMPLETED' && !isDone) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        iv.title?.toLowerCase().includes(q) ||
        iv.job?.title?.toLowerCase().includes(q) ||
        iv.job?.company?.name?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-900 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 text-xs font-semibold text-indigo-200">
              <Bot className="h-3.5 w-3.5" /> Live Voice &amp; Chat AI Interviewer
            </span>
            <h1 className="text-2xl font-bold tracking-tight">My AI Bot Interviews</h1>
            <p className="text-sm text-indigo-100/80 max-w-xl">
              Practice and complete JD &amp; resume-tailored technical, real-life scenario, and behavioral
              interviews with Aria, our interactive AI Interviewer.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-2.5 border border-white/10">
              <p className="text-lg font-bold">{pending.length}</p>
              <p className="text-indigo-200">Pending</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-2.5 border border-white/10">
              <p className="text-lg font-bold">{completed.length}</p>
              <p className="text-indigo-200">Completed</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-2.5 border border-white/10">
              <p className="text-lg font-bold">{avgScore ?? '—'}</p>
              <p className="text-indigo-200">Avg / 10</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          {[
            { id: 'ALL', label: `All (${interviews.length})` },
            { id: 'PENDING', label: `Pending (${pending.length})` },
            { id: 'COMPLETED', label: `Completed (${completed.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                filterTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search role or company..."
            className="w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
          />
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Bot}
          title="No AI Bot interviews assigned yet"
          description="When a recruiter assigns a JD + resume-tailored AI Bot interview to you, it will appear right here."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((iv) => {
            const isDone = iv.status === 'COMPLETED' || iv.status === 'EVALUATED' || iv.status === 'ABANDONED';
            const isInProgress = iv.status === 'IN_PROGRESS';
            const answeredCount = iv._count?.answers || 0;
            const totalCount = iv._count?.questions || iv.questions?.length || 0;

            return (
              <div
                key={iv.id}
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
                        {isDone ? <Award className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors truncate">
                          {iv.title}
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                          <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span className="font-medium text-slate-700 truncate">
                            {iv.job?.company?.name || 'Hiring Company'}
                          </span>
                          <span>·</span>
                          <span className="truncate">{iv.job?.title || 'Target Role'}</span>
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={iv.status} />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                      <p className="text-slate-400 flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" /> Questions
                      </p>
                      <p className="font-bold text-slate-800 mt-0.5">
                        {answeredCount} / {totalCount}
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                      <p className="text-slate-400 flex items-center gap-1">
                        <Sparkles className="h-3 w-3" /> Focus
                      </p>
                      <p className="font-bold text-slate-800 mt-0.5 truncate">{iv.interviewType}</p>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5">
                      <p className="text-slate-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {isDone ? 'Score' : 'Mode'}
                      </p>
                      <p className="font-bold text-indigo-700 mt-0.5">
                        {iv.report ? `${iv.report.averageScore}/10` : 'Proctored Video'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs text-slate-400">
                    Assigned {new Date(iv.createdAt).toLocaleDateString()}
                  </span>
                  <Link
                    to={`/candidate/interviews/${iv.id}`}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition shadow-sm ${
                      isDone
                        ? 'bg-slate-900 text-white hover:bg-slate-800'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> View Transcript &amp; Summary
                      </>
                    ) : isInProgress ? (
                      <>
                        <PlayCircle className="h-3.5 w-3.5" /> Resume AI Interview
                      </>
                    ) : (
                      <>
                        <Bot className="h-3.5 w-3.5" /> Start AI Interview
                      </>
                    )}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
