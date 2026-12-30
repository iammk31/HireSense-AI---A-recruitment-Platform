import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Sparkles,
  Bot,
  Send,
  Trash2,
  ArrowRight,
  Users,
  Briefcase,
} from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { candidateApi } from '../api/candidateApi.js';
import { aiInterviewApi } from '../api/aiInterviewApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { useToast } from '../context/ToastContext.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';

const cleanPlainText = (text) =>
  typeof text === 'string'
    ? text
        .replace(/\*\*/g, '')
        .replace(/__/g, '')
        .replace(/(^|\s)\*([^*\n]{1,120})\*(?=[\s.,;:!?)]|$)/g, '$1$2')
    : '';

const CATEGORY_STYLE = {
  TECHNICAL: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  SCENARIO: 'bg-amber-100 text-amber-800 border-amber-200',
  BEHAVIORAL: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  HR: 'bg-purple-100 text-purple-700 border-purple-200',
};

export function AiInterviewsPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  const [jobId, setJobId] = useState(() => searchParams.get('jobId') || '');
  const [candidateId, setCandidateId] = useState(() => searchParams.get('candidateId') || '');
  const [interviewType, setInterviewType] = useState('MIXED');
  const [questionCount, setQuestionCount] = useState(6);
  const [mode, setMode] = useState('AI_BOT');
  const [draftQuestions, setDraftQuestions] = useState([]);

  const { data: jobsRes } = useQuery({
    queryKey: ['jobs', { limit: 100 }],
    queryFn: () => jobApi.list({ limit: 100 }),
  });
  const { data: candidatesRes } = useQuery({
    queryKey: ['candidates', { limit: 100 }],
    queryFn: () => candidateApi.list({ limit: 100 }),
  });
  const { data: interviewsRes, isLoading: listLoading } = useQuery({
    queryKey: ['interviews'],
    queryFn: () => aiInterviewApi.list({ limit: 50 }),
    refetchInterval: 15000,
  });

  const generateMutation = useMutation({
    mutationFn: () =>
      aiInterviewApi.generateQuestions({
        jobId,
        candidateId,
        interviewType,
        questionCount: Number(questionCount),
      }),
    onSuccess: (res) => {
      setDraftQuestions(
        (res.data?.questions || []).map((q) => ({
          ...q,
          questionText: cleanPlainText(q.questionText),
          rationale: cleanPlainText(q.rationale || ''),
        }))
      );
      showToast({
        title: `RAG Interview Questions Ready (${res.data?.ragChunksUsed || 0} resume excerpts used)`,
        type: 'success',
      });
    },
    onError: (err) =>
      showToast({
        title: 'Failed to generate questions',
        message: err.response?.data?.message || err.message,
        type: 'error',
      }),
  });

  const createMutation = useMutation({
    mutationFn: () => {
      const jobTitle = jobsRes?.data?.find((j) => j.id === jobId)?.title || 'AI Interview';
      const cand = candidatesRes?.data?.find((c) => c.id === candidateId);
      const candName = cand?.fullName || 'Candidate';
      return aiInterviewApi.create({
        jobId,
        candidateId,
        title: `${jobTitle} — ${candName}`,
        mode,
        interviewType,
        questions: draftQuestions,
      });
    },
    onSuccess: () => {
      setDraftQuestions([]);
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      if (candidateId) {
        queryClient.invalidateQueries({ queryKey: ['candidate-interviews', candidateId] });
      }
      showToast({
        title:
          mode === 'AI_BOT'
            ? 'AI Bot Interview assigned to candidate portal'
            : 'Interview session created',
        message: 'Results & recordings will appear inside that Candidate profile.',
        type: 'success',
      });
    },
    onError: (err) =>
      showToast({
        title: 'Failed to create interview',
        message: err.response?.data?.message || err.message,
        type: 'error',
      }),
  });

  const updateDraftQuestion = (idx, patch) => {
    setDraftQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  };

  const removeDraftQuestion = (idx) => {
    setDraftQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const jobs = jobsRes?.data || [];
  const candidates = candidatesRes?.data || [];
  const interviews = interviewsRes?.data || [];
  const pendingCount = interviews.filter(
    (i) => i.status === 'SCHEDULED' || i.status === 'IN_PROGRESS'
  ).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 text-xs font-semibold text-indigo-200">
              <Bot className="h-3.5 w-3.5" /> Autonomous JD + Resume AI Interviewer
            </span>
            <h1 className="text-2xl font-bold tracking-tight">AI Bot Interviews</h1>
            <p className="text-sm text-indigo-100/80 max-w-2xl">
              Generate tailored technical, real-life production scenario, and behavioral questions
              grounded in the job description and candidate&apos;s resume, then assign to the
              candidate portal. Inspect all AI scores, transcripts, PDF reports, and proctored video
              recordings inside the Candidates section.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-2.5 border border-white/10 text-center">
              <p className="text-lg font-bold">{interviews.length}</p>
              <p className="text-indigo-200">Assigned</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-2.5 border border-white/10 text-center">
              <p className="text-lg font-bold">{pendingCount}</p>
              <p className="text-indigo-200">Pending</p>
            </div>
            <Link
              to={APP_ROUTES.CANDIDATES}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 hover:bg-indigo-50 px-4 py-2.5 text-xs sm:text-sm font-bold shadow-md transition"
            >
              <Users className="h-4 w-4 text-indigo-600" /> View Results in Candidates
            </Link>
          </div>
        </div>
      </div>

      {/* Step 1: Generator Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              1. Generate JD &amp; Resume-Tailored AI Interview
            </h2>
            <p className="text-xs text-slate-500">
              Cross-references the selected JD requirements with the candidate&apos;s OCR resume analysis.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <select
            value={jobId}
            onChange={(e) => setJobId(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:border-indigo-600 focus:outline-none"
          >
            <option value="">Select Job (JD)...</option>
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>
                {j.title}
              </option>
            ))}
          </select>

          <select
            value={candidateId}
            onChange={(e) => setCandidateId(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:border-indigo-600 focus:outline-none"
          >
            <option value="">Select Registered Candidate...</option>
            {candidates.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName} {c.email ? `(${c.email})` : ''}
              </option>
            ))}
          </select>

          <select
            value={interviewType}
            onChange={(e) => setInterviewType(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:border-indigo-600 focus:outline-none"
          >
            <option value="MIXED">Mixed (Tech + Real-Life Scenario + Behavioral)</option>
            <option value="TECHNICAL">Deep Technical + Scenarios</option>
            <option value="BEHAVIORAL">Behavioral + Workplace Scenarios</option>
            <option value="HR">HR &amp; Culture Fit</option>
          </select>

          <div className="grid grid-cols-2 gap-2">
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="rounded-xl border border-slate-300 px-2.5 py-2.5 text-sm bg-white focus:border-indigo-600 focus:outline-none"
            >
              <option value={4}>4 Qs</option>
              <option value={6}>6 Qs</option>
              <option value={8}>8 Qs</option>
              <option value={10}>10 Qs</option>
            </select>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="rounded-xl border border-slate-300 px-2.5 py-2.5 text-sm bg-white focus:border-indigo-600 focus:outline-none"
            >
              <option value="AI_BOT">AI Bot Mode</option>
              <option value="MANUAL">HR Manual</option>
            </select>
          </div>

          <button
            type="button"
            disabled={!jobId || !candidateId || generateMutation.isPending}
            onClick={() => generateMutation.mutate()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 shadow-sm transition"
          >
            <Sparkles className="h-4 w-4" />
            {generateMutation.isPending ? 'Tailoring AI Set...' : 'Generate Questions'}
          </button>
        </div>

        {draftQuestions.length > 0 && (
          <div className="mt-4 space-y-3 border-t border-slate-200 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-800">
                Preview &amp; Customize Questions ({draftQuestions.length})
              </p>
              <button
                type="button"
                onClick={() => createMutation.mutate()}
                disabled={createMutation.isPending || draftQuestions.length === 0}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 shadow-sm disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                {createMutation.isPending
                  ? 'Assigning...'
                  : mode === 'AI_BOT'
                  ? 'Assign AI Bot Interview to Candidate'
                  : 'Create Manual Interview Session'}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {draftQuestions.map((q, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-sm space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                          CATEGORY_STYLE[q.category] || CATEGORY_STYLE.TECHNICAL
                        }`}
                      >
                        {q.category}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {q.difficulty}
                      </span>
                    </div>
                    {draftQuestions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeDraftQuestion(idx)}
                        className="text-slate-400 hover:text-rose-600 p-1"
                        title="Remove question"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={2}
                    value={q.questionText}
                    onChange={(e) => updateDraftQuestion(idx, { questionText: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                  {q.rationale && (
                    <p className="text-xs text-slate-500 italic">Why this Q: {q.rationale}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Dispatch Tracker — All Results Live Inside Candidate Section */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Assigned AI Interview Sessions ({interviews.length})
            </h2>
            <p className="text-xs text-slate-500">
              All AI rubric scores, executive reports, transcripts, PDF exports, and proctored video recordings are shown inside the Candidate section.
            </p>
          </div>
          <Link
            to={APP_ROUTES.CANDIDATES}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 px-3.5 py-2 text-xs font-bold text-indigo-700 transition"
          >
            Open Candidates Section <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {listLoading ? (
          <LoadingSkeleton rows={3} />
        ) : interviews.length === 0 ? (
          <p className="text-xs text-slate-500 py-8 text-center">No interviews created yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {interviews.map((iv) => (
              <div
                key={iv.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        iv.mode === 'AI_BOT'
                          ? 'bg-indigo-100 text-indigo-700'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {iv.mode === 'AI_BOT' ? 'AI BOT' : 'MANUAL'}
                    </span>
                    <StatusBadge status={iv.status} />
                  </div>
                  <p className="text-sm font-bold text-slate-900 truncate">{iv.title}</p>
                  <p className="text-xs text-slate-500 inline-flex items-center gap-1 truncate">
                    <Briefcase className="h-3.5 w-3.5 shrink-0" />
                    {iv.job?.title || iv.interviewType}
                  </p>
                </div>

                <Link
                  to={`/candidates/${iv.candidateId}?tab=ai-interviews&interviewId=${iv.id}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-white hover:bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 transition"
                >
                  View Result in Candidate Profile <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
