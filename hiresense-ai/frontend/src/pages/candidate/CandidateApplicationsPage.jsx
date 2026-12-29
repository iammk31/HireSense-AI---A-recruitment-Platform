import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Send, Briefcase, Code2, PlayCircle, CheckCircle2 } from 'lucide-react';
import { candidateApi } from '../../api/candidateApi.js';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { APP_ROUTES } from '../../constants/routes.js';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export function CandidateApplicationsPage() {
  const { data: appsRes, isLoading } = useQuery({
    queryKey: ['portal-applications'],
    queryFn: () => candidateApi.getPortalApplications(),
  });

  const { data: testsRes } = useQuery({
    queryKey: ['portal-assessments'],
    queryFn: () => aiInterviewApi.listPortalAssessments(),
  });

  const applications = appsRes?.data || [];
  const assessmentsByJobId = new Map();
  for (const test of testsRes?.data || []) {
    if (!assessmentsByJobId.has(test.jobId)) {
      assessmentsByJobId.set(test.jobId, test);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Applied JDs</h1>
          <p className="text-sm text-slate-500">
            All job descriptions you have applied to, along with any assessments assigned by HR.
          </p>
        </div>
        <Link
          to={APP_ROUTES.CANDIDATE_JOBS}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Browse Open JDs
        </Link>
      </div>

      {isLoading ? (
        <LoadingSkeleton rows={4} />
      ) : applications.length === 0 ? (
        <EmptyState
          icon={Send}
          title="No applied JDs yet"
          description="Browse Open JDs and apply with your OCR-parsed resume."
          action={
            <Link
              to={APP_ROUTES.CANDIDATE_JOBS}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              <Briefcase className="h-4 w-4" /> View Open JDs
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {applications.map((app) => {
            const assignedTest = assessmentsByJobId.get(app.jobId);
            const isTestDone = assignedTest?.status === 'EVALUATED' || assignedTest?.status === 'SUBMITTED';

            return (
              <div
                key={app.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-wrap items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h2 className="text-base font-bold text-slate-900">
                    {app.job?.title || `Job ${app.jobId.slice(0, 8)}`}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {app.job?.company?.name || 'Hiring Company'} · {app.job?.department || 'Department'} ·{' '}
                    {app.job?.location || ''}
                  </p>
                  <p className="text-xs text-slate-400">
                    Applied {new Date(app.createdAt).toLocaleDateString()} · Resume:{' '}
                    {app.resume?.originalFileName || 'Attached'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {typeof app.aiMatchScore === 'number' && (
                    <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                      AI Match: {Math.round(app.aiMatchScore)}%
                    </span>
                  )}
                  <StatusBadge status={app.status} />

                  {assignedTest && (
                    <Link
                      to={`/candidate/tests/${assignedTest.id}`}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white ${
                        isTestDone ? 'bg-slate-800 hover:bg-slate-900' : 'bg-emerald-600 hover:bg-emerald-700'
                      }`}
                    >
                      {isTestDone ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Test Score: {assignedTest.totalScore}%
                        </>
                      ) : (
                        <>
                          <PlayCircle className="h-3.5 w-3.5" /> Give Assessment
                        </>
                      )}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
