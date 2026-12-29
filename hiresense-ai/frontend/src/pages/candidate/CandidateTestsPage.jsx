import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Code2, Clock, ClipboardCheck, PlayCircle, CheckCircle2 } from 'lucide-react';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export function CandidateTestsPage() {
  const { data: res, isLoading } = useQuery({
    queryKey: ['portal-assessments'],
    queryFn: () => aiInterviewApi.listPortalAssessments(),
    refetchInterval: 15000,
  });

  const assessments = res?.data || [];
  const pendingTests = assessments.filter((t) => t.status === 'ASSIGNED' || t.status === 'IN_PROGRESS');
  const completedTests = assessments.filter((t) => t.status === 'EVALUATED' || t.status === 'SUBMITTED');

  const renderCard = (test) => {
    const isDone = test.status === 'EVALUATED' || test.status === 'SUBMITTED';
    return (
      <div
        key={test.id}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
      >
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{test.title}</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                JD: {test.job?.title || 'Target Role'} · {test.job?.company?.name || 'Hiring Company'}
              </p>
            </div>
            <StatusBadge status={test.status} />
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-slate-600 pt-1">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1">
              <Clock className="h-3.5 w-3.5" /> {test.durationMinutes} mins
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1">
              <ClipboardCheck className="h-3.5 w-3.5" /> {test.mcqCount} MCQs
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1">
              <Code2 className="h-3.5 w-3.5" /> {test.codingCount} Coding
            </span>
          </div>

          {isDone && typeof test.totalScore === 'number' && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900">
              <strong>Final Score: {test.totalScore}%</strong> (MCQ: {test.mcqScore ?? '—'}% · Coding:{' '}
              {test.codingScore ?? '—'}%)
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <Link
            to={`/candidate/tests/${test.id}`}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white ${
              isDone ? 'bg-slate-800 hover:bg-slate-900' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isDone ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> View Results
              </>
            ) : (
              <>
                <PlayCircle className="h-4 w-4" />{' '}
                {test.status === 'IN_PROGRESS' ? 'Continue Assessment' : 'Give Assessment'}
              </>
            )}
          </Link>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Assessments</h1>
        <p className="text-sm text-slate-500">
          AI-generated MCQ & Coding tests assigned by HR for your applied JDs.
        </p>
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : assessments.length === 0 ? (
        <EmptyState
          icon={Code2}
          title="No assessments assigned yet"
          description="Once HR assigns an assessment for one of your Applied JDs, it will appear here so you can take it."
        />
      ) : (
        <div className="space-y-6">
          {pendingTests.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-700">
                Pending Assessments ({pendingTests.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{pendingTests.map(renderCard)}</div>
            </section>
          )}

          {completedTests.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                Completed & Graded ({completedTests.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{completedTests.map(renderCard)}</div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
