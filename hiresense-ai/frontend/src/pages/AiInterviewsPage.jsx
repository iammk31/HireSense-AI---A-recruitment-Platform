import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Sparkles, MessageSquareCode, Download, CheckCircle2 } from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { candidateApi } from '../api/candidateApi.js';
import { aiInterviewApi } from '../api/aiInterviewApi.js';
import { useToast } from '../context/ToastContext.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';

export function AiInterviewsPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [jobId, setJobId] = useState('');
  const [candidateId, setCandidateId] = useState('');
  const [interviewType, setInterviewType] = useState('MIXED');
  const [draftQuestions, setDraftQuestions] = useState([]);
  const [activeInterviewId, setActiveInterviewId] = useState('');
  const [answersMap, setAnswersMap] = useState({});

  const { data: jobsRes } = useQuery({ queryKey: ['jobs', { limit: 100 }], queryFn: () => jobApi.list({ limit: 100 }) });
  const { data: candidatesRes } = useQuery({
    queryKey: ['candidates', { limit: 100 }],
    queryFn: () => candidateApi.list({ limit: 100 }),
  });
  const { data: interviewsRes, isLoading: listLoading } = useQuery({
    queryKey: ['interviews'],
    queryFn: () => aiInterviewApi.list({ limit: 50 }),
  });
  const { data: activeInterviewRes } = useQuery({
    queryKey: ['interview', activeInterviewId],
    queryFn: () => aiInterviewApi.getById(activeInterviewId),
    enabled: Boolean(activeInterviewId),
  });

  const generateMutation = useMutation({
    mutationFn: () =>
      aiInterviewApi.generateQuestions({ jobId, candidateId, interviewType, questionCount: 6 }),
    onSuccess: (res) => {
      setDraftQuestions(res.data?.questions || []);
      showToast({ title: 'Questions generated with Grok AI', type: 'success' });
    },
    onError: (err) => showToast({ title: 'Failed to generate questions', message: err.response?.data?.message, type: 'error' }),
  });

  const createMutation = useMutation({
    mutationFn: () => {
      const jobTitle = jobsRes?.data?.find((j) => j.id === jobId)?.title || 'Interview';
      const candName = candidatesRes?.data?.find((c) => c.id === candidateId)?.fullName || 'Candidate';
      return aiInterviewApi.create({
        jobId,
        candidateId,
        title: `${jobTitle} — ${candName}`,
        interviewType,
        questions: draftQuestions,
      });
    },
    onSuccess: (res) => {
      setDraftQuestions([]);
      setActiveInterviewId(res.data.id);
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      showToast({ title: 'Interview session created', type: 'success' });
    },
  });

  const evaluateMutation = useMutation({
    mutationFn: async (interview) => {
      const payload = interview.questions.map((q) => ({
        questionId: q.id,
        answerText: answersMap[q.id] || q.answer?.answerText || '',
      }));
      await aiInterviewApi.submitAnswers(interview.id, payload);
      return aiInterviewApi.evaluate(interview.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['interview', activeInterviewId] });
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      showToast({ title: 'AI evaluation report ready', type: 'success' });
    },
    onError: (err) => showToast({ title: 'Evaluation failed', message: err.response?.data?.message, type: 'error' }),
  });

  const handleDownloadReport = async (id) => {
    const res = await aiInterviewApi.downloadReport(id);
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-report-${id}.md`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const jobs = jobsRes?.data || [];
  const candidates = candidatesRes?.data || [];
  const interviews = interviewsRes?.data || [];
  const activeInterview = activeInterviewRes?.data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">AI Interviews</h1>
        <p className="text-sm text-slate-500">
          Generate tailored interview questions, record candidate answers, and review rubric-based AI evaluations.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <h2 className="text-base font-semibold text-slate-900">1. Generate Role-Specific Interview Set</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select
            value={jobId}
            onChange={(e) => setJobId(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">Select Job...</option>
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>{j.title}</option>
            ))}
          </select>

          <select
            value={candidateId}
            onChange={(e) => setCandidateId(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">Select Candidate...</option>
            {candidates.map((c) => (
              <option key={c.id} value={c.id}>{c.fullName}</option>
            ))}
          </select>

          <select
            value={interviewType}
            onChange={(e) => setInterviewType(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="MIXED">Mixed (Tech + Behavioral + HR)</option>
            <option value="TECHNICAL">Technical Only</option>
            <option value="BEHAVIORAL">Behavioral Only</option>
            <option value="HR">HR / Culture</option>
          </select>

          <button
            type="button"
            disabled={!jobId || !candidateId || generateMutation.isPending}
            onClick={() => generateMutation.mutate()}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" />
            {generateMutation.isPending ? 'Generating...' : 'Generate Questions'}
          </button>
        </div>

        {draftQuestions.length > 0 && (
          <div className="mt-4 space-y-3 border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-800">Preview Generated Questions ({draftQuestions.length})</p>
              <button
                type="button"
                onClick={() => createMutation.mutate()}
                disabled={createMutation.isPending}
                className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                {createMutation.isPending ? 'Creating...' : 'Start Interview Session'}
              </button>
            </div>
            {draftQuestions.map((q, idx) => (
              <div key={idx} className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-sm">
                <span className="text-[11px] font-semibold text-indigo-600 uppercase">
                  {q.category} · {q.difficulty}
                </span>
                <p className="font-medium text-slate-900 mt-0.5">{q.questionText}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Interview Sessions</h2>
          {listLoading ? (
            <LoadingSkeleton rows={3} />
          ) : interviews.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No interviews created yet.</p>
          ) : (
            <div className="space-y-2">
              {interviews.map((iv) => (
                <button
                  key={iv.id}
                  type="button"
                  onClick={() => setActiveInterviewId(iv.id)}
                  className={`w-full text-left rounded-lg border p-3 transition ${
                    activeInterviewId === iv.id
                      ? 'border-indigo-500 bg-indigo-50/50'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-900 truncate">{iv.title}</p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <StatusBadge status={iv.status} />
                    {iv.report && (
                      <span className="text-xs font-bold text-indigo-600">{iv.report.averageScore}/10</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          {!activeInterview ? (
            <div className="py-12 text-center text-slate-500">
              <MessageSquareCode className="h-8 w-8 mx-auto mb-2 text-slate-400" />
              <p className="text-sm">Select an interview session to record answers and run AI evaluation.</p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{activeInterview.title}</h2>
                  <p className="text-xs text-slate-500">{activeInterview.interviewType} Interview</p>
                </div>
                <div className="flex gap-2">
                  {activeInterview.report && (
                    <button
                      type="button"
                      onClick={() => handleDownloadReport(activeInterview.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Download className="h-3.5 w-3.5" /> Download Report
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={evaluateMutation.isPending}
                    onClick={() => evaluateMutation.mutate(activeInterview)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {evaluateMutation.isPending ? 'Evaluating...' : 'Submit & Evaluate with AI'}
                  </button>
                </div>
              </div>

              {activeInterview.report && (
                <div className="rounded-xl bg-indigo-50/60 border border-indigo-200 p-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-900">AI Evaluation Report (Advisory)</span>
                    <span className="text-lg font-extrabold text-indigo-700">
                      {activeInterview.report.averageScore} / 10
                    </span>
                  </div>
                  <p className="text-slate-700">{activeInterview.report.executiveSummary}</p>
                  <p className="text-xs text-indigo-800 italic">{activeInterview.report.recommendationNote}</p>
                </div>
              )}

              <div className="space-y-4">
                {activeInterview.questions.map((q) => {
                  const ev = q.answer?.evaluation;
                  return (
                    <div key={q.id} className="rounded-lg border border-slate-200 p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-indigo-600">
                          Q{q.orderIndex} · {q.category} · {q.difficulty}
                        </span>
                        {ev && (
                          <span className="text-xs font-bold text-emerald-700">Score: {ev.overallScore}/10</span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{q.questionText}</p>
                      <textarea
                        rows={3}
                        value={answersMap[q.id] ?? q.answer?.answerText ?? ''}
                        onChange={(e) => setAnswersMap((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Record candidate's answer or transcript notes..."
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
                      />
                      {ev && (
                        <div className="rounded-lg bg-slate-50 p-3 text-xs space-y-1">
                          <p className="text-slate-700">{ev.explanation}</p>
                          <p className="text-slate-500">
                            Tech: {ev.technicalCorrectness} | Problem-Solving: {ev.problemSolving} | Comm:{' '}
                            {ev.communication} | Relevance: {ev.relevance} | Depth: {ev.depthOfKnowledge}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
