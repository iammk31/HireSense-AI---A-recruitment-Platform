import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Sparkles,
  Bot,
  MessageSquareCode,
  Download,
  CheckCircle2,
  Send,
  Trash2,
  FileText,
  UserCheck,
  Briefcase,
  Award,
  Layers,
  Video,
  ShieldAlert,
  Cloud,
  XCircle,
  Clock,
} from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { candidateApi } from '../api/candidateApi.js';
import { aiInterviewApi } from '../api/aiInterviewApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';

const cleanPlainText = (text) =>
  typeof text === 'string'
    ? text.replace(/\*\*/g, '').replace(/__/g, '').replace(/(^|\s)\*([^*\n]{1,120})\*(?=[\s.,;:!?)]|$)/g, '$1$2')
    : '';

const CATEGORY_STYLE = {
  TECHNICAL: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  SCENARIO: 'bg-amber-100 text-amber-800 border-amber-200',
  BEHAVIORAL: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  HR: 'bg-purple-100 text-purple-700 border-purple-200',
};

export function AiInterviewsPage() {
  const { accessToken } = useAuth();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const hrVideoRef = useRef(null);

  const [jobId, setJobId] = useState(() => searchParams.get('jobId') || '');
  const [candidateId, setCandidateId] = useState(() => searchParams.get('candidateId') || '');
  const [interviewType, setInterviewType] = useState('MIXED');
  const [questionCount, setQuestionCount] = useState(6);
  const [mode, setMode] = useState('AI_BOT');
  const [draftQuestions, setDraftQuestions] = useState([]);
  const [activeInterviewId, setActiveInterviewId] = useState('');
  const [activeTab, setActiveTab] = useState('QUESTIONS');
  const [answersMap, setAnswersMap] = useState({});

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
  const { data: activeInterviewRes } = useQuery({
    queryKey: ['interview', activeInterviewId],
    queryFn: () => aiInterviewApi.getById(activeInterviewId),
    enabled: Boolean(activeInterviewId),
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
    onSuccess: (res) => {
      setDraftQuestions([]);
      setActiveInterviewId(res.data.id);
      setActiveTab('QUESTIONS');
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      showToast({
        title:
          mode === 'AI_BOT'
            ? 'AI Bot Interview assigned to candidate portal'
            : 'Interview session created',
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

  const evaluateMutation = useMutation({
    mutationFn: async (interview) => {
      const hasTyped = Object.keys(answersMap).some((k) => answersMap[k]?.trim());
      if (hasTyped) {
        const payload = interview.questions
          .map((q) => ({
            questionId: q.id,
            answerText: (answersMap[q.id] ?? q.answer?.answerText ?? '').trim(),
          }))
          .filter((a) => a.answerText.length > 0);
        if (payload.length > 0) {
          await aiInterviewApi.submitAnswers(interview.id, payload);
        }
      }
      return aiInterviewApi.evaluate(interview.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['interview', activeInterviewId] });
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      showToast({ title: '5-Dimension AI evaluation report ready', type: 'success' });
    },
    onError: (err) =>
      showToast({
        title: 'Evaluation failed',
        message: err.response?.data?.message || err.message,
        type: 'error',
      }),
  });

  const handleDownloadReport = async (id) => {
    const res = await aiInterviewApi.downloadReport(id);
    const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-report-${id}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const updateDraftQuestion = (idx, patch) => {
    setDraftQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  };

  const removeDraftQuestion = (idx) => {
    setDraftQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const jobs = jobsRes?.data || [];
  const candidates = candidatesRes?.data || [];
  const interviews = interviewsRes?.data || [];
  const activeInterview = activeInterviewRes?.data;
  const botTranscript = Array.isArray(activeInterview?.conversationTranscript)
    ? activeInterview.conversationTranscript
    : [];
  const proctoringEvents = Array.isArray(activeInterview?.proctoringEvents)
    ? activeInterview.proctoringEvents
    : [];
  const proctoringSummary = activeInterview?.proctoringSummary || {};

  const seekVideoTo = (seconds) => {
    if (hrVideoRef.current && typeof seconds === 'number') {
      hrVideoRef.current.currentTime = Math.max(0, seconds);
      hrVideoRef.current.play().catch(() => {});
    }
  };

  const formatMmSs = (sec) => {
    if (typeof sec !== 'number') return '--:--';
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };

  const activeRecordingSrc = activeInterview?.recordingUrl
    ? activeInterview.recordingProvider === 'CLOUDINARY' ||
      activeInterview.recordingUrl.startsWith('http')
      ? activeInterview.recordingUrl
      : aiInterviewApi.getInterviewRecordingStreamUrl(activeInterview.id, accessToken)
    : null;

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
              Generate tailored technical, real-life production scenario, and behavioral questions grounded in the
              job description and candidate&apos;s resume, assign to the candidate portal for live voice/chat AI
              interviewing, and inspect rubric reports.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-2.5 border border-white/10 text-center">
              <p className="text-lg font-bold">{interviews.length}</p>
              <p className="text-indigo-200">Total Sessions</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur px-4 py-2.5 border border-white/10 text-center">
              <p className="text-lg font-bold">
                {interviews.filter((i) => i.status === 'EVALUATED').length}
              </p>
              <p className="text-indigo-200">Evaluated</p>
            </div>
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
                      <span className="text-[11px] font-semibold text-slate-500">{q.difficulty}</span>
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

      {/* Step 2: Sessions List + Transcript & Rubric Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Interview Sessions</h2>
            <span className="text-xs text-slate-400">{interviews.length} total</span>
          </div>
          {listLoading ? (
            <LoadingSkeleton rows={3} />
          ) : interviews.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No interviews created yet.</p>
          ) : (
            <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
              {interviews.map((iv) => (
                <button
                  key={iv.id}
                  type="button"
                  onClick={() => {
                    setActiveInterviewId(iv.id);
                    setActiveTab('QUESTIONS');
                  }}
                  className={`w-full text-left rounded-xl border p-3.5 transition ${
                    activeInterviewId === iv.id
                      ? 'border-indigo-500 bg-indigo-50/60 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900 truncate">{iv.title}</p>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        iv.mode === 'AI_BOT'
                          ? 'bg-indigo-100 text-indigo-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {iv.mode === 'AI_BOT' ? 'AI BOT' : 'MANUAL'}
                    </span>
                  </div>
                  {iv.candidateEmail && (
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{iv.candidateEmail}</p>
                  )}
                  <div className="mt-2 flex items-center justify-between">
                    <StatusBadge status={iv.status} />
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-400">
                        {iv._count?.answers || 0}/{iv._count?.questions || 0} ans
                      </span>
                      {iv.report && (
                        <span className="font-extrabold text-indigo-700">{iv.report.averageScore}/10</span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {!activeInterview ? (
            <div className="py-16 text-center text-slate-500">
              <MessageSquareCode className="h-10 w-10 mx-auto mb-3 text-slate-300" />
              <p className="text-sm font-medium text-slate-700">
                Select an interview session to inspect the AI Bot conversation, candidate responses &amp;
                5-dimension rubric report.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900">{activeInterview.title}</h2>
                    <StatusBadge status={activeInterview.status} />
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {activeInterview.mode === 'AI_BOT' ? 'Candidate AI Bot' : 'HR Manual'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      {activeInterview.job?.title || activeInterview.interviewType}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <UserCheck className="h-3.5 w-3.5" />
                      {activeInterview.candidate?.fullName || activeInterview.candidateEmail || 'Candidate'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5" />
                      {activeInterview.interviewType}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeInterview.status === 'ABANDONED' && (
                <div className="rounded-2xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900 flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Interview Abandoned by Proctoring System</p>
                    <p className="text-xs text-rose-700 mt-0.5">
                      {activeInterview.abandonedReason || 'Maximum allowed tab switches exceeded.'} (Tab
                      Switches: {activeInterview.tabSwitchCount}/{activeInterview.maxTabSwitches || 3})
                    </p>
                  </div>
                </div>
              )}

              {activeInterview.report && (
                    <button
                      type="button"
                      onClick={() => handleDownloadReport(activeInterview.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <Download className="h-3.5 w-3.5" /> Download PDF Report
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={evaluateMutation.isPending}
                    onClick={() => evaluateMutation.mutate(activeInterview)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {evaluateMutation.isPending
                      ? 'Evaluating...'
                      : activeInterview.report
                      ? 'Re-run AI Evaluation'
                      : 'Evaluate Answers with AI'}
                  </button>
                </div>
              </div>

              {activeInterview.status === 'ABANDONED' && (
                <div className="rounded-2xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900 flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Interview Abandoned by Proctoring System</p>
                    <p className="text-xs text-rose-700 mt-0.5">
                      {activeInterview.abandonedReason || 'Maximum allowed tab switches exceeded.'} (Tab
                      Switches: {activeInterview.tabSwitchCount}/{activeInterview.maxTabSwitches || 3})
                    </p>
                  </div>
                </div>
              )}

              {activeInterview.report && (
                <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-slate-50 border border-indigo-200 p-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-bold text-indigo-900">
                      <Award className="h-4 w-4 text-indigo-600" /> AI Evaluation Report (Advisory)
                    </span>
                    <span className="text-xl font-extrabold text-indigo-700">
                      {activeInterview.report.averageScore} / 10
                    </span>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {activeInterview.report.executiveSummary}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {Array.isArray(activeInterview.report.strengthsSummary) &&
                      activeInterview.report.strengthsSummary.length > 0 && (
                        <div className="rounded-xl bg-white/80 p-3 border border-emerald-200">
                          <p className="font-bold text-emerald-800 mb-1">Key Strengths</p>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                            {activeInterview.report.strengthsSummary.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    {Array.isArray(activeInterview.report.areasOfConcern) &&
                      activeInterview.report.areasOfConcern.length > 0 && (
                        <div className="rounded-xl bg-white/80 p-3 border border-amber-200">
                          <p className="font-bold text-amber-800 mb-1">Areas of Concern</p>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                            {activeInterview.report.areasOfConcern.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                  <p className="text-xs text-indigo-900 italic">
                    {activeInterview.report.recommendationNote}
                  </p>
                </div>
              )}

              {/* View Switcher Tabs */}
              <div className="flex gap-2 border-b border-slate-200 pb-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('QUESTIONS')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeTab === 'QUESTIONS'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" /> Questions &amp; Rubric ({activeInterview.questions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('TRANSCRIPT')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeTab === 'TRANSCRIPT'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Bot className="h-3.5 w-3.5" /> AI Bot Conversation ({botTranscript.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('VIDEO')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeTab === 'VIDEO'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Video className="h-3.5 w-3.5" /> Video Recording &amp; Proctoring ({proctoringEvents.length})
                </button>
              </div>

              {activeTab === 'VIDEO' ? (
                <div className="space-y-4">
                  {/* Cloudinary Video + Voice Player */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-950 overflow-hidden shadow-sm">
                    {activeRecordingSrc ? (
                      <>
                        <video
                          ref={hrVideoRef}
                          controls
                          src={activeRecordingSrc}
                          className="w-full max-h-[380px] bg-black"
                        />
                        <div className="px-4 py-2.5 bg-slate-900 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                            <Cloud className="h-3.5 w-3.5" />
                            Saved in {activeInterview.recordingProvider || 'CLOUDINARY'}
                          </span>
                          <div className="flex items-center gap-3 text-slate-400">
                            {activeInterview.recordingDurationSeconds != null && (
                              <span>Duration: {formatMmSs(activeInterview.recordingDurationSeconds)}</span>
                            )}
                            {activeInterview.recordingSizeBytes != null && (
                              <span>
                                Size: {(activeInterview.recordingSizeBytes / (1024 * 1024)).toFixed(2)} MB
                              </span>
                            )}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="py-12 px-6 text-center text-slate-400 text-xs space-y-2">
                        <Video className="h-8 w-8 mx-auto text-slate-500" />
                        <p>
                          No video recording uploaded yet. The candidate&apos;s camera + microphone stream is
                          uploaded to Cloudinary automatically when the interview finishes or abandons.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Proctoring Summary Counters */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <p className="text-slate-500 font-medium">Tab Switches</p>
                      <p
                        className={`text-lg font-extrabold mt-0.5 ${
                          (activeInterview.tabSwitchCount || 0) > (activeInterview.maxTabSwitches || 3)
                            ? 'text-rose-600'
                            : 'text-slate-900'
                        }`}
                      >
                        {activeInterview.tabSwitchCount || 0} / {activeInterview.maxTabSwitches || 3}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <p className="text-slate-500 font-medium">2+ People Alerts</p>
                      <p className="text-lg font-extrabold mt-0.5 text-rose-700">
                        {proctoringSummary.multipleFaceAlerts ??
                          proctoringEvents.filter((e) => e.eventType === 'MULTIPLE_FACES').length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <p className="text-slate-500 font-medium">Off-Center Alerts</p>
                      <p className="text-lg font-extrabold mt-0.5 text-amber-700">
                        {proctoringSummary.offCenterAlerts ??
                          proctoringEvents.filter((e) => e.eventType === 'OFF_CENTER').length}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                      <p className="text-slate-500 font-medium">No-Face Alerts</p>
                      <p className="text-lg font-extrabold mt-0.5 text-slate-800">
                        {proctoringSummary.noFaceAlerts ??
                          proctoringEvents.filter((e) => e.eventType === 'NO_FACE').length}
                      </p>
                    </div>
                  </div>

                  {/* Clickable Synced Event & Proctoring Timeline */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <ShieldAlert className="h-3.5 w-3.5 text-indigo-600" /> Synchronized Proctoring &amp;
                      Interview Event Log
                    </h3>
                    {proctoringEvents.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4 text-center">
                        Clean session — no proctoring violations recorded.
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {proctoringEvents.map((ev) => (
                          <div
                            key={ev.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs"
                          >
                            <div className="min-w-0">
                              <span
                                className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold mr-2 ${
                                  ev.eventType === 'MULTIPLE_FACES' || ev.eventType === 'TAB_SWITCH'
                                    ? 'bg-rose-100 text-rose-700'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {ev.eventType}
                              </span>
                              <span className="font-medium text-slate-800">{ev.message}</span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {typeof ev.offsetSeconds === 'number' && activeRecordingSrc && (
                                <button
                                  type="button"
                                  onClick={() => seekVideoTo(ev.offsetSeconds)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100"
                                >
                                  <Clock className="h-3 w-3" /> {formatMmSs(ev.offsetSeconds)}
                                </button>
                              )}
                              <span className="text-[10px] text-slate-400">
                                {ev.timestamp ? new Date(ev.timestamp).toLocaleTimeString() : ''}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : activeTab === 'TRANSCRIPT' ? (
                <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {botTranscript.length === 0 ? (
                    <p className="text-xs text-slate-500 py-8 text-center">
                      No AI Bot conversation turns recorded yet. Once the candidate starts the interview in
                      their portal, every message and follow-up appears here.
                    </p>
                  ) : (
                    botTranscript.map((msg) => {
                      const isBot = msg.sender === 'BOT';
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                              isBot
                                ? 'bg-slate-100 text-slate-800 border border-slate-200'
                                : 'bg-indigo-600 text-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-3 mb-1">
                              <span
                                className={`text-[11px] font-bold ${
                                  isBot ? 'text-indigo-700' : 'text-indigo-100'
                                }`}
                              >
                                {msg.speaker}
                              </span>
                              {msg.timestamp && (
                                <span
                                  className={`text-[10px] ${
                                    isBot ? 'text-slate-400' : 'text-indigo-200'
                                  }`}
                                >
                                  {new Date(msg.timestamp).toLocaleTimeString()}
                                </span>
                              )}
                            </div>
                            <p className="whitespace-pre-wrap leading-relaxed">{cleanPlainText(msg.text)}</p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {activeInterview.questions.map((q) => {
                    const ev = q.answer?.evaluation;
                    return (
                      <div key={q.id} className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-700">Q{q.orderIndex}</span>
                            <span
                              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                                CATEGORY_STYLE[q.category] || CATEGORY_STYLE.TECHNICAL
                              }`}
                            >
                              {q.category}
                            </span>
                            <span className="text-xs text-slate-500">{q.difficulty}</span>
                          </div>
                          {ev && (
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                              Score: {ev.overallScore}/10
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-slate-900">{q.questionText}</p>
                        {q.followUpQuestion && (
                          <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900">
                            <span className="font-bold">AI Bot Adaptive Follow-up:</span>{' '}
                            {q.followUpQuestion}
                          </div>
                        )}
                        <textarea
                          rows={3}
                          value={answersMap[q.id] ?? q.answer?.answerText ?? ''}
                          onChange={(e) =>
                            setAnswersMap((prev) => ({ ...prev, [q.id]: e.target.value }))
                          }
                          placeholder={
                            activeInterview.mode === 'AI_BOT'
                              ? 'Awaiting candidate response via AI Bot portal (or enter manual notes)...'
                              : "Record candidate's answer or transcript notes..."
                          }
                          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
                        />
                        {ev && (
                          <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1.5 border border-slate-200">
                            <p className="text-slate-700">{ev.explanation}</p>
                            <div className="flex flex-wrap gap-3 text-[11px] font-medium text-slate-600">
                              <span>Technical: {ev.technicalCorrectness}/10</span>
                              <span>Problem-Solving: {ev.problemSolving}/10</span>
                              <span>Communication: {ev.communication}/10</span>
                              <span>Relevance: {ev.relevance}/10</span>
                              <span>Depth: {ev.depthOfKnowledge}/10</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
