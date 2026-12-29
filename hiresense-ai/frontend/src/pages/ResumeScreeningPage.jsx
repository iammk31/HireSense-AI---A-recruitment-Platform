import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { UploadCloud, Sparkles, Check, X, RefreshCw, FileText } from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { candidateApi } from '../api/candidateApi.js';
import { aiResumeApi } from '../api/aiResumeApi.js';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';

export function ResumeScreeningPage() {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [selectedJobId, setSelectedJobId] = useState(searchParams.get('jobId') || '');
  const [files, setFiles] = useState([]);

  const { data: jobsRes } = useQuery({
    queryKey: ['jobs', { limit: 100 }],
    queryFn: () => jobApi.list({ limit: 100 }),
  });

  const jobs = jobsRes?.data || [];

  useEffect(() => {
    if (!selectedJobId && jobs.length > 0) {
      setSelectedJobId(jobs[0].id);
    }
  }, [jobs, selectedJobId]);

  const { data: statusRes } = useQuery({
    queryKey: ['job-processing', selectedJobId],
    queryFn: () => aiResumeApi.getJobStatus(selectedJobId),
    enabled: Boolean(selectedJobId),
    refetchInterval: (query) => {
      const s = query.state.data?.data?.summary;
      return s && (s.queued > 0 || s.processing > 0) ? 3000 : false;
    },
  });

  const { data: matchesRes, isLoading: matchesLoading } = useQuery({
    queryKey: ['job-matches', selectedJobId],
    queryFn: () => aiResumeApi.getJobMatches(selectedJobId),
    enabled: Boolean(selectedJobId),
  });

  const { data: candidatesRes } = useQuery({
    queryKey: ['candidates', { jobId: selectedJobId }],
    queryFn: () => candidateApi.list({ jobId: selectedJobId, limit: 100 }),
    enabled: Boolean(selectedJobId),
  });

  const uploadMutation = useMutation({
    mutationFn: () => candidateApi.uploadResumes(selectedJobId, files),
    onSuccess: (res) => {
      setFiles([]);
      queryClient.invalidateQueries({ queryKey: ['job-processing', selectedJobId] });
      queryClient.invalidateQueries({ queryKey: ['job-matches', selectedJobId] });
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      showToast({
        title: 'AI Screening Started',
        message: `${res.data?.uploadedCount || 0} resume(s) queued for Grok parsing and pgvector matching.`,
        type: 'success',
      });
    },
    onError: (err) => {
      showToast({ title: 'Upload failed', message: err.response?.data?.message, type: 'error' });
    },
  });

  const rematchMutation = useMutation({
    mutationFn: () => aiResumeApi.rematchJob(selectedJobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['job-matches', selectedJobId] });
      showToast({ title: 'Re-matching completed', type: 'success' });
    },
  });

  const decisionMutation = useMutation({
    mutationFn: ({ applicationId, status }) =>
      candidateApi.updateApplicationStatus(applicationId, { status }),
    onSuccess: (_res, vars) => {
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      showToast({ title: `Candidate marked ${vars.status}`, type: 'success' });
    },
  });

  const summary = statusRes?.data?.summary;
  const matches = matchesRes?.data || [];
  const candidates = candidatesRes?.data || [];

  const applicationByCandidateId = new Map();
  const candidateMap = new Map();
  for (const c of candidates) {
    candidateMap.set(c.id, c);
    const app = c.applications?.find((a) => a.jobId === selectedJobId);
    if (app) applicationByCandidateId.set(c.id, app);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">AI Resume Screening</h1>
          <p className="text-sm text-slate-500">
            Upload candidate resumes, run semantic vector matching, and review explainable AI scores.
          </p>
        </div>
        {selectedJobId && (
          <button
            type="button"
            onClick={() => rematchMutation.mutate()}
            disabled={rematchMutation.isPending}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className={`h-4 w-4 ${rematchMutation.isPending ? 'animate-spin' : ''}`} />
            Re-score Matches
          </button>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Select Target Job</label>
            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            >
              <option value="">Choose a job...</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} ({j.department})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Upload Resumes (PDF or DOCX, multiple allowed)
            </label>
            <div className="flex gap-2">
              <label className="flex-1 cursor-pointer rounded-lg border border-dashed border-slate-300 px-3.5 py-2 text-sm text-slate-600 hover:border-indigo-500 flex items-center gap-2">
                <UploadCloud className="h-4 w-4 text-indigo-600 shrink-0" />
                <span className="truncate">
                  {files.length > 0 ? `${files.length} file(s) selected` : 'Select PDF/DOCX resumes...'}
                </span>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={(e) => setFiles(Array.from(e.target.files || []))}
                />
              </label>
              <button
                type="button"
                disabled={!selectedJobId || files.length === 0 || uploadMutation.isPending}
                onClick={() => uploadMutation.mutate()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                {uploadMutation.isPending ? 'Uploading...' : 'Start AI Analysis'}
              </button>
            </div>
          </div>
        </div>

        {summary && summary.total > 0 && (
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-slate-700">AI Processing Queue Progress</span>
            <div className="flex gap-4">
              <span>Total: <b>{summary.total}</b></span>
              <span className="text-indigo-600">Queued/Processing: <b>{summary.queued + summary.processing}</b></span>
              <span className="text-emerald-600">Completed: <b>{summary.completed}</b></span>
              {summary.failed > 0 && <span className="text-rose-600">Failed: <b>{summary.failed}</b></span>}
            </div>
          </div>
        )}
      </div>

      {matchesLoading ? (
        <LoadingSkeleton rows={4} />
      ) : matches.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No AI match results yet"
          description="Select a job and upload candidate resumes to see ranked scores, matched skills, and transparent AI reasoning."
        />
      ) : (
        <div className="space-y-4">
          {matches.map((match, idx) => {
            const candidate = candidateMap.get(match.candidateId);
            const app = applicationByCandidateId.get(match.candidateId);
            const profile = match.analysis?.structuredProfile || {};

            return (
              <div key={match.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                        #{idx + 1}
                      </span>
                      <Link
                        to={`/candidates/${match.candidateId}`}
                        className="text-lg font-bold text-slate-900 hover:text-indigo-600"
                      >
                        {candidate?.fullName || profile.fullName || 'Candidate'}
                      </Link>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {profile.currentTitle || candidate?.currentTitle || 'Applicant'} ·{' '}
                      {profile.totalExperienceYears ?? candidate?.totalExperienceYears ?? '—'} yrs experience
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-2xl font-extrabold text-indigo-600">{Math.round(match.overallScore)}%</p>
                      <p className="text-[11px] text-slate-500">Overall Match</p>
                    </div>
                    {app && (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            decisionMutation.mutate({ applicationId: app.id, status: 'SHORTLISTED' })
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                        >
                          <Check className="h-3.5 w-3.5" /> Shortlist
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            decisionMutation.mutate({ applicationId: app.id, status: 'REJECTED' })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                        >
                          <X className="h-3.5 w-3.5" /> Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">{match.explanation}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase text-emerald-700 mb-1.5">Matched Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(match.matchedSkills || []).length === 0 ? (
                        <span className="text-xs text-slate-400">None detected</span>
                      ) : (
                        match.matchedSkills.map((s) => (
                          <span key={s} className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs text-emerald-700">
                            {s}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-rose-700 mb-1.5">Missing Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(match.missingSkills || []).length === 0 ? (
                        <span className="text-xs text-slate-400">No missing required skills</span>
                      ) : (
                        match.missingSkills.map((s) => (
                          <span key={s} className="rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-xs text-rose-700">
                            {s}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
