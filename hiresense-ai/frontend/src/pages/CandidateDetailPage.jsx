import { useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams, Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  Send,
  FileDown,
  Sparkles,
  ClipboardCheck,
  Bot,
  Video,
  ShieldCheck,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Clock,
  Award,
  CheckCircle2,
  Code2,
  ClipboardList,
  Download,
  FileText,
  Layers,
  ShieldAlert,
  Cloud,
  XCircle,
  UserCheck,
  MessageSquareCode,
} from 'lucide-react';
import { candidateApi } from '../api/candidateApi.js';
import { aiResumeApi } from '../api/aiResumeApi.js';
import { aiInterviewApi } from '../api/aiInterviewApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { isAdminRole } from '../constants/roles.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

const SUGGESTED_QUESTIONS = [
  "What is this candidate's experience with Node.js and PostgreSQL?",
  'Which projects demonstrate frontend or React experience?',
  'Summarize this candidate’s professional background.',
];

const CATEGORY_STYLE = {
  TECHNICAL: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  SCENARIO: 'bg-amber-100 text-amber-800 border-amber-200',
  BEHAVIORAL: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  HR: 'bg-purple-100 text-purple-700 border-purple-200',
};

const cleanPlainText = (text) =>
  typeof text === 'string'
    ? text
        .replace(/\*\*/g, '')
        .replace(/__/g, '')
        .replace(/(^|\s)\*([^*\n]{1,120})\*(?=[\s.,;:!?)]|$)/g, '$1$2')
    : '';

const formatMmSs = (sec) => {
  if (typeof sec !== 'number') return '--:--';
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

export function CandidateDetailPage() {
  const { user, accessToken } = useAuth();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const readOnlyAdmin = isAdminRole(user?.role);
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const hrVideoRef = useRef(null);

  const rawTab = searchParams.get('tab');
  const activeSection =
    rawTab === 'assessments' || rawTab === 'ai-interviews' ? rawTab : 'overview';

  const setActiveSection = (tab) => {
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    setSearchParams(next, { replace: true });
  };

  const [question, setQuestion] = useState('');
  const [ragHistory, setRagHistory] = useState([]);
  const [asking, setAsking] = useState(false);
  const [downloadingResume, setDownloadingResume] = useState(false);

  const [selectedAssessmentId, setSelectedAssessmentId] = useState(
    () => searchParams.get('assessmentId') || ''
  );
  const [selectedInterviewId, setSelectedInterviewId] = useState(
    () => searchParams.get('interviewId') || ''
  );
  const [interviewSubTab, setInterviewSubTab] = useState('QUESTIONS');
  const [answersMap, setAnswersMap] = useState({});

  const { data: candidateRes, isLoading } = useQuery({
    queryKey: ['candidate', candidateId],
    queryFn: () => candidateApi.getById(candidateId),
  });

  const { data: analysisRes } = useQuery({
    queryKey: ['candidate-analysis', candidateId],
    queryFn: () => aiResumeApi.getCandidateAnalysis(candidateId),
    retry: false,
  });

  const { data: assessmentsRes, isLoading: assessmentsLoading } = useQuery({
    queryKey: ['candidate-assessments', candidateId],
    queryFn: () => aiInterviewApi.listAssessments({ candidateId, limit: 50 }),
    retry: false,
  });

  const { data: interviewsRes, isLoading: interviewsLoading } = useQuery({
    queryKey: ['candidate-interviews', candidateId],
    queryFn: () => aiInterviewApi.list({ candidateId, limit: 50 }),
    retry: false,
  });

  const assessments = assessmentsRes?.data || [];
  const interviews = interviewsRes?.data || [];

  const effectiveAssessmentId =
    assessments.find((a) => a.id === selectedAssessmentId)?.id || assessments[0]?.id || '';
  const effectiveInterviewId =
    interviews.find((iv) => iv.id === selectedInterviewId)?.id || interviews[0]?.id || '';

  const { data: activeAssessmentRes } = useQuery({
    queryKey: ['hr-assessment', effectiveAssessmentId],
    queryFn: () => aiInterviewApi.getAssessmentById(effectiveAssessmentId),
    enabled: Boolean(effectiveAssessmentId),
  });

  const { data: activeInterviewRes } = useQuery({
    queryKey: ['interview', effectiveInterviewId],
    queryFn: () => aiInterviewApi.getById(effectiveInterviewId),
    enabled: Boolean(effectiveInterviewId),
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
      queryClient.invalidateQueries({ queryKey: ['interview', effectiveInterviewId] });
      queryClient.invalidateQueries({ queryKey: ['candidate-interviews', candidateId] });
      queryClient.invalidateQueries({ queryKey: ['interviews'] });
      showToast({ title: '5-Dimension AI evaluation report ready', type: 'success' });
    },
    onError: (err) => {
      showToast({
        title: 'Evaluation failed',
        message: err.response?.data?.message || err.message,
        type: 'error',
      });
    },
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

  const handleDownloadResume = async () => {
    if (!latestResume || downloadingResume) return;
    setDownloadingResume(true);
    try {
      const res = await candidateApi.downloadResume(candidate.id, latestResume.id);
      const blob = new Blob([res.data], {
        type: res.headers?.['content-type'] || latestResume.mimeType || 'application/pdf',
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = latestResume.originalFileName || `${candidate.fullName || 'candidate'}-resume.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      showToast({
        title: 'Failed to download resume',
        message: err.response?.data?.message || err.message,
        type: 'error',
      });
    } finally {
      setDownloadingResume(false);
    }
  };

  const seekVideoTo = (seconds) => {
    if (hrVideoRef.current && typeof seconds === 'number') {
      hrVideoRef.current.currentTime = Math.max(0, seconds);
      hrVideoRef.current.play().catch(() => {});
    }
  };

  const askRag = async (qText) => {
    const prompt = (qText || question).trim();
    if (!prompt || readOnlyAdmin) return;
    setAsking(true);
    try {
      const res = await aiResumeApi.askCandidateRag(candidateId, prompt);
      setRagHistory((prev) => [...prev, { question: prompt, ...res.data }]);
      if (!qText) setQuestion('');
    } finally {
      setAsking(false);
    }
  };

  if (isLoading) return <LoadingSkeleton rows={6} />;
  if (!candidateRes?.data) return <p className="text-sm text-slate-500">Candidate not found.</p>;

  const candidate = candidateRes.data;
  const analysis = analysisRes?.data;
  const profile = analysis?.structuredProfile || {};
  const latestResume = candidate.resumes?.[0];
  const latestApp = candidate.applications?.[0];

  const activeAssessment = activeAssessmentRes?.data;
  const activeInterview = activeInterviewRes?.data;
  const botTranscript = Array.isArray(activeInterview?.conversationTranscript)
    ? activeInterview.conversationTranscript
    : [];
  const proctoringEvents = Array.isArray(activeInterview?.proctoringEvents)
    ? activeInterview.proctoringEvents
    : [];
  const proctoringSummary = activeInterview?.proctoringSummary || {};

  const activeRecordingSrc = activeInterview?.recordingUrl
    ? activeInterview.recordingProvider === 'CLOUDINARY' ||
      activeInterview.recordingUrl.startsWith('http')
      ? activeInterview.recordingUrl
      : aiInterviewApi.getInterviewRecordingStreamUrl(activeInterview.id, accessToken)
    : null;

  const latestEvaluatedAssessment = assessments.find((a) => typeof a.totalScore === 'number');
  const latestEvaluatedInterview = interviews.find((iv) => iv.report?.averageScore != null);

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate(APP_ROUTES.CANDIDATES)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Candidates
      </button>

      {/* Hero Header Card */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {candidate.fullName}
              </h1>
              {latestApp && <StatusBadge status={latestApp.status} />}
              {readOnlyAdmin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/20 px-3 py-0.5 text-xs font-semibold text-indigo-100">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-300" /> Admin Read-Only Oversight
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-indigo-100/90">
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-indigo-300" />
                {candidate.currentTitle || 'Candidate'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-4 w-4 text-indigo-300" />
                {candidate.email}
              </span>
              {candidate.phone && (
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-indigo-300" />
                  {candidate.phone}
                </span>
              )}
              {candidate.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-indigo-300" />
                  {candidate.location}
                </span>
              )}
              {candidate.totalExperienceYears != null && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-indigo-300" />
                  {candidate.totalExperienceYears} yrs experience
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {latestResume && (
              <button
                type="button"
                disabled={downloadingResume}
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 rounded-2xl bg-white text-slate-900 hover:bg-indigo-50 px-4 py-2.5 text-xs sm:text-sm font-bold shadow-sm transition disabled:opacity-60"
              >
                <FileDown className="h-4 w-4 text-indigo-600" />
                {downloadingResume ? 'Downloading...' : 'Download Resume'}
              </button>
            )}
          </div>
        </div>

        {/* Unified Candidate KPI Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-white/10">
          <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-2.5">
            <p className="text-[11px] font-semibold text-indigo-200 uppercase">Resume Match</p>
            <p className="text-lg font-extrabold mt-0.5">
              {typeof latestApp?.aiMatchScore === 'number'
                ? `${Math.round(latestApp.aiMatchScore)}%`
                : 'Pending'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveSection('assessments')}
            className="text-left rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-2.5 transition"
          >
            <p className="text-[11px] font-semibold text-emerald-200 uppercase">
              Assessments ({assessments.length})
            </p>
            <p className="text-lg font-extrabold mt-0.5">
              {latestEvaluatedAssessment ? `${latestEvaluatedAssessment.totalScore}%` : 'View'}
            </p>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('ai-interviews')}
            className="text-left rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-2.5 transition"
          >
            <p className="text-[11px] font-semibold text-sky-200 uppercase">
              AI Interviews ({interviews.length})
            </p>
            <p className="text-lg font-extrabold mt-0.5">
              {latestEvaluatedInterview ? `${latestEvaluatedInterview.report.averageScore}/10` : 'View'}
            </p>
          </button>
          <div className="rounded-2xl bg-white/10 border border-white/10 px-4 py-2.5">
            <p className="text-[11px] font-semibold text-indigo-200 uppercase">Applications</p>
            <p className="text-lg font-extrabold mt-0.5">{(candidate.applications || []).length}</p>
          </div>
        </div>
      </div>

      {/* Unified Candidate Workspace Section Tabs */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
        <button
          type="button"
          onClick={() => setActiveSection('overview')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition ${
            activeSection === 'overview'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FileText className="h-4 w-4" />
          Overview &amp; Resume OCR
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('assessments')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition ${
            activeSection === 'assessments'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ClipboardCheck className="h-4 w-4" />
          Assessment Results
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
              activeSection === 'assessments'
                ? 'bg-white/20 text-white'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            {assessments.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('ai-interviews')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition ${
            activeSection === 'ai-interviews'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Bot className="h-4 w-4" />
          AI Interview Results
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
              activeSection === 'ai-interviews'
                ? 'bg-white/20 text-white'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            {interviews.length}
          </span>
        </button>
      </div>

      {activeSection === 'assessments' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Candidate Assessment Results (MCQ &amp; Coding)
              </h2>
              <p className="text-xs text-slate-500">
                Inspect scores, candidate answers, submitted source code, compiler test results, and AI code reviews.
              </p>
            </div>
            {!readOnlyAdmin && (
              <Link
                to={
                  latestApp
                    ? `${APP_ROUTES.ASSESSMENTS}?jobId=${latestApp.jobId}&candidateId=${candidate.id}`
                    : `${APP_ROUTES.ASSESSMENTS}?candidateId=${candidate.id}`
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-sm transition"
              >
                <ClipboardCheck className="h-4 w-4" /> Assign New Assessment
              </Link>
            )}
          </div>

          {assessmentsLoading ? (
            <LoadingSkeleton rows={4} />
          ) : assessments.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm space-y-2">
              <ClipboardList className="h-10 w-10 mx-auto text-slate-300" />
              <p className="text-sm font-semibold text-slate-700">
                No assessments assigned to {candidate.fullName} yet.
              </p>
              <p className="text-xs text-slate-400">
                Generate and assign an MCQ + Coding assessment from the Assessments studio to track scores here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  Assigned Tests ({assessments.length})
                </h3>
                <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                  {assessments.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setSelectedAssessmentId(a.id)}
                      className={`w-full text-left rounded-xl border p-3.5 transition ${
                        effectiveAssessmentId === a.id
                          ? 'border-indigo-500 bg-indigo-50/70 shadow-sm'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <p className="text-sm font-bold text-slate-900 truncate">{a.title}</p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {a.job?.title || 'Job Role'} · {a.durationMinutes} mins
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <StatusBadge status={a.status} />
                        {typeof a.totalScore === 'number' && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                            <Award className="h-3 w-3" /> {a.totalScore}%
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                {!activeAssessment ? (
                  <LoadingSkeleton rows={4} />
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {activeAssessment.title}
                        </h3>
                        <p className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mt-0.5">
                          <span>{activeAssessment.job?.title || 'Job Role'}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {activeAssessment.durationMinutes} mins
                          </span>
                          {activeAssessment.submittedAt && (
                            <>
                              <span>·</span>
                              <span>
                                Submitted: {new Date(activeAssessment.submittedAt).toLocaleString()}
                              </span>
                            </>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={activeAssessment.status} />
                        {typeof activeAssessment.totalScore === 'number' && (
                          <span className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white">
                            Total: {activeAssessment.totalScore}%
                          </span>
                        )}
                      </div>
                    </div>

                    {typeof activeAssessment.totalScore === 'number' && (
                      <div className="grid grid-cols-3 gap-3 text-xs">
                        <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-3">
                          <p className="text-indigo-600 font-semibold">Total Score</p>
                          <p className="text-xl font-extrabold text-indigo-900 mt-0.5">
                            {activeAssessment.totalScore}%
                          </p>
                        </div>
                        <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-3">
                          <p className="text-emerald-700 font-semibold">MCQ Score</p>
                          <p className="text-xl font-extrabold text-emerald-900 mt-0.5">
                            {activeAssessment.mcqScore ?? '—'}
                            {activeAssessment.mcqScore != null ? '%' : ''}
                          </p>
                        </div>
                        <div className="rounded-xl bg-sky-50 border border-sky-100 p-3">
                          <p className="text-sky-700 font-semibold">Coding Score</p>
                          <p className="text-xl font-extrabold text-sky-900 mt-0.5">
                            {activeAssessment.codingScore ?? '—'}
                            {activeAssessment.codingScore != null ? '%' : ''}
                          </p>
                        </div>
                      </div>
                    )}

                    {activeAssessment.aiFeedback && (
                      <div className="rounded-xl bg-gradient-to-r from-indigo-50 to-slate-50 border border-indigo-200 p-4 text-xs space-y-1">
                        <p className="font-bold text-indigo-900">AI Evaluation Summary</p>
                        <p className="text-indigo-800 leading-relaxed">
                          {cleanPlainText(activeAssessment.aiFeedback)}
                        </p>
                      </div>
                    )}

                    <div className="space-y-3">
                      {(activeAssessment.questions || []).map((q) => {
                        const sub = q.submission;
                        return (
                          <div
                            key={q.id}
                            className="rounded-xl border border-slate-200 p-4 text-xs space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1.5 font-bold text-indigo-700 uppercase">
                                {q.questionType === 'CODING' ? (
                                  <Code2 className="h-3.5 w-3.5" />
                                ) : (
                                  <ClipboardList className="h-3.5 w-3.5" />
                                )}
                                Q{q.orderIndex} · {q.questionType} ({q.points} pts)
                              </span>
                              {sub && (
                                <span className="font-bold text-emerald-700">
                                  Earned: {sub.scoreEarned ?? 0}/{q.points}
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-semibold text-slate-900 whitespace-pre-wrap">
                              {cleanPlainText(q.questionText)}
                            </p>
                            {q.questionType === 'MCQ' && sub && (
                              <div className="space-y-1.5">
                                <p className="text-slate-600">
                                  Candidate chose:{' '}
                                  <strong>
                                    Option {String.fromCharCode(65 + (sub.selectedOptionIndex ?? 0))}
                                  </strong>{' '}
                                  (
                                  {sub.isCorrect
                                    ? 'Correct'
                                    : `Incorrect — Correct: ${String.fromCharCode(
                                        65 + (q.correctOptionIndex ?? 0)
                                      )}`}
                                  )
                                </p>
                                {Array.isArray(q.options) && q.options.length > 0 && (
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                    {q.options.map((opt, idx) => {
                                      const isCorrectOpt = idx === q.correctOptionIndex;
                                      const isChosenOpt = idx === sub.selectedOptionIndex;
                                      return (
                                        <div
                                          key={idx}
                                          className={`rounded-lg border px-2.5 py-1.5 ${
                                            isCorrectOpt
                                              ? 'border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold'
                                              : isChosenOpt
                                              ? 'border-rose-300 bg-rose-50 text-rose-800'
                                              : 'border-slate-200 bg-slate-50 text-slate-600'
                                          }`}
                                        >
                                          {String.fromCharCode(65 + idx)}. {cleanPlainText(opt)}
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            )}
                            {q.questionType === 'CODING' && sub && (
                              <div className="space-y-2">
                                <p className="text-slate-600">
                                  Language: <strong>{sub.language || '—'}</strong> · Passed{' '}
                                  <strong>
                                    {sub.passedTestCases ?? 0}/{sub.totalTestCases ?? 0}
                                  </strong>{' '}
                                  test cases
                                </p>
                                {sub.sourceCode && (
                                  <pre className="rounded-xl bg-slate-950 text-slate-100 p-3.5 overflow-x-auto text-[11px]">
                                    {sub.sourceCode}
                                  </pre>
                                )}
                                {sub.aiCodeReview && (
                                  <p className="text-indigo-800 bg-indigo-50 border border-indigo-100 rounded-lg p-2.5">
                                    {cleanPlainText(sub.aiCodeReview)}
                                  </p>
                                )}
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
          )}
        </div>
      ) : activeSection === 'ai-interviews' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Candidate AI Interview Results, Proctoring &amp; Recordings
              </h2>
              <p className="text-xs text-slate-500">
                Review rubric evaluations, download PDF reports, inspect transcripts, and replay proctored video recordings.
              </p>
            </div>
            {!readOnlyAdmin && (
              <Link
                to={
                  latestApp
                    ? `${APP_ROUTES.AI_INTERVIEWS}?jobId=${latestApp.jobId}&candidateId=${candidate.id}`
                    : `${APP_ROUTES.AI_INTERVIEWS}?candidateId=${candidate.id}`
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white shadow-sm transition"
              >
                <Bot className="h-4 w-4" /> Assign New AI Interview
              </Link>
            )}
          </div>

          {interviewsLoading ? (
            <LoadingSkeleton rows={4} />
          ) : interviews.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm space-y-2">
              <MessageSquareCode className="h-10 w-10 mx-auto text-slate-300" />
              <p className="text-sm font-semibold text-slate-700">
                No AI interviews assigned to {candidate.fullName} yet.
              </p>
              <p className="text-xs text-slate-400">
                Assign a JD + Resume AI Bot Interview from the AI Interviews page to review reports and video recordings here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  AI Interview Sessions ({interviews.length})
                </h3>
                <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
                  {interviews.map((iv) => (
                    <button
                      key={iv.id}
                      type="button"
                      onClick={() => {
                        setSelectedInterviewId(iv.id);
                        setInterviewSubTab('QUESTIONS');
                      }}
                      className={`w-full text-left rounded-xl border p-3.5 transition ${
                        effectiveInterviewId === iv.id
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
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {iv.job?.title || iv.interviewType}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <StatusBadge status={iv.status} />
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-slate-400">
                            {iv._count?.answers || 0}/{iv._count?.questions || 0} ans
                          </span>
                          {iv.report && (
                            <span className="font-extrabold text-indigo-700">
                              {iv.report.averageScore}/10
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                {!activeInterview ? (
                  <LoadingSkeleton rows={5} />
                ) : (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900">
                            {activeInterview.title}
                          </h3>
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
                            {activeInterview.candidate?.fullName || candidate.fullName}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Layers className="h-3.5 w-3.5" />
                            {activeInterview.interviewType}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {activeInterview.report && (
                          <button
                            type="button"
                            onClick={() => handleDownloadReport(activeInterview.id)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            <Download className="h-3.5 w-3.5" /> Download PDF Report
                          </button>
                        )}
                        {!readOnlyAdmin && (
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
                        )}
                      </div>
                    </div>

                    {activeInterview.status === 'ABANDONED' && (
                      <div className="rounded-2xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900 flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">Interview Abandoned by Proctoring System</p>
                          <p className="text-xs text-rose-700 mt-0.5">
                            {activeInterview.abandonedReason || 'Maximum allowed tab switches exceeded.'}{' '}
                            (Tab Switches: {activeInterview.tabSwitchCount}/
                            {activeInterview.maxTabSwitches || 3})
                          </p>
                        </div>
                      </div>
                    )}

                    {activeInterview.report && (
                      <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-slate-50 border border-indigo-200 p-4 space-y-3 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-bold text-indigo-900">
                            <Award className="h-4 w-4 text-indigo-600" /> AI Evaluation Report
                            (Advisory)
                          </span>
                          <span className="text-xl font-extrabold text-indigo-700">
                            {activeInterview.report.averageScore} / 10
                          </span>
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          {cleanPlainText(activeInterview.report.executiveSummary)}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          {Array.isArray(activeInterview.report.strengthsSummary) &&
                            activeInterview.report.strengthsSummary.length > 0 && (
                              <div className="rounded-xl bg-white/80 p-3 border border-emerald-200">
                                <p className="font-bold text-emerald-800 mb-1">Key Strengths</p>
                                <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                                  {activeInterview.report.strengthsSummary.map((s, i) => (
                                    <li key={i}>{cleanPlainText(s)}</li>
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
                                    <li key={i}>{cleanPlainText(s)}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                        </div>
                        <p className="text-xs text-indigo-900 italic">
                          {cleanPlainText(activeInterview.report.recommendationNote)}
                        </p>
                      </div>
                    )}

                    {/* View Switcher Tabs */}
                    <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
                      <button
                        type="button"
                        onClick={() => setInterviewSubTab('QUESTIONS')}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          interviewSubTab === 'QUESTIONS'
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <FileText className="h-3.5 w-3.5" /> Questions &amp; Rubric (
                        {activeInterview.questions.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setInterviewSubTab('TRANSCRIPT')}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          interviewSubTab === 'TRANSCRIPT'
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Bot className="h-3.5 w-3.5" /> AI Bot Conversation ({botTranscript.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setInterviewSubTab('VIDEO')}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          interviewSubTab === 'VIDEO'
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Video className="h-3.5 w-3.5" /> Video Recording &amp; Proctoring (
                        {proctoringEvents.length})
                      </button>
                    </div>

                    {interviewSubTab === 'VIDEO' ? (
                      <div className="space-y-4">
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
                                    <span>
                                      Duration: {formatMmSs(activeInterview.recordingDurationSeconds)}
                                    </span>
                                  )}
                                  {activeInterview.recordingSizeBytes != null && (
                                    <span>
                                      Size:{' '}
                                      {(
                                        activeInterview.recordingSizeBytes /
                                        (1024 * 1024)
                                      ).toFixed(2)}{' '}
                                      MB
                                    </span>
                                  )}
                                </div>
                              </div>
                            </>
                          ) : (
                            <div className="py-12 px-6 text-center text-slate-400 text-xs space-y-2">
                              <Video className="h-8 w-8 mx-auto text-slate-500" />
                              <p>
                                No video recording uploaded yet. The candidate&apos;s camera + microphone
                                stream is uploaded automatically when the interview finishes or abandons.
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                            <p className="text-slate-500 font-medium">Tab Switches</p>
                            <p
                              className={`text-lg font-extrabold mt-0.5 ${
                                (activeInterview.tabSwitchCount || 0) >
                                (activeInterview.maxTabSwitches || 3)
                                  ? 'text-rose-600'
                                  : 'text-slate-900'
                              }`}
                            >
                              {activeInterview.tabSwitchCount || 0} /{' '}
                              {activeInterview.maxTabSwitches || 3}
                            </p>
                          </div>
                          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                            <p className="text-slate-500 font-medium">2+ People Alerts</p>
                            <p className="text-lg font-extrabold mt-0.5 text-rose-700">
                              {proctoringSummary.multipleFaceAlerts ??
                                proctoringEvents.filter((e) => e.eventType === 'MULTIPLE_FACES')
                                  .length}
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

                        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                            <ShieldAlert className="h-3.5 w-3.5 text-indigo-600" /> Synchronized
                            Proctoring &amp; Interview Event Log
                          </h4>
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
                                        ev.eventType === 'MULTIPLE_FACES' ||
                                        ev.eventType === 'TAB_SWITCH'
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
                                      {ev.timestamp
                                        ? new Date(ev.timestamp).toLocaleTimeString()
                                        : ''}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ) : interviewSubTab === 'TRANSCRIPT' ? (
                      <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
                        {botTranscript.length === 0 ? (
                          <p className="text-xs text-slate-500 py-8 text-center">
                            No AI Bot conversation turns recorded yet. Once the candidate starts the
                            interview in their portal, every message and follow-up appears here.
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
                                  <p className="whitespace-pre-wrap leading-relaxed">
                                    {cleanPlainText(msg.text)}
                                  </p>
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
                            <div
                              key={q.id}
                              className="rounded-xl border border-slate-200 p-4 space-y-2.5"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-slate-700">
                                    Q{q.orderIndex}
                                  </span>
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
                              <p className="text-sm font-semibold text-slate-900">
                                {cleanPlainText(q.questionText)}
                              </p>
                              {q.followUpQuestion && (
                                <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900">
                                  <span className="font-bold">AI Bot Adaptive Follow-up:</span>{' '}
                                  {cleanPlainText(q.followUpQuestion)}
                                </div>
                              )}
                              {readOnlyAdmin ? (
                                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-700">
                                  {q.answer?.answerText || 'No candidate answer recorded yet.'}
                                </div>
                              ) : (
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
                              )}
                              {ev && (
                                <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1.5 border border-slate-200">
                                  <p className="text-slate-700">{cleanPlainText(ev.explanation)}</p>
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
          )}
        </div>
      ) : (
        <>
          {/* Main Details & RAG Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-base font-bold text-slate-900 mb-2">AI Executive Summary</h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {analysis?.aiSummary || 'Resume analysis is pending or unavailable.'}
                </p>
                {profile.technicalSkills?.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase text-slate-500 mb-2">
                      Extracted Skills
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.technicalSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {profile.experience?.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="text-base font-bold text-slate-900 mb-3">Work Experience</h2>
                  <div className="space-y-4">
                    {profile.experience.map((exp, idx) => (
                      <div key={idx} className="border-l-2 border-indigo-200 pl-3.5">
                        <p className="text-sm font-semibold text-slate-900">
                          {exp.role} · <span className="text-indigo-600">{exp.company}</span>
                        </p>
                        {exp.duration && <p className="text-xs text-slate-400">{exp.duration}</p>}
                        <ul className="mt-1.5 list-disc list-inside text-xs text-slate-600 space-y-1">
                          {(exp.highlights || []).map((h, i) => (
                            <li key={i}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-base font-bold text-slate-900 mb-3">Application History</h2>
                <div className="space-y-2.5">
                  {(candidate.applications || []).map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-wrap items-center justify-between gap-3 text-sm border border-slate-200/80 rounded-xl p-3.5"
                    >
                      <div>
                        <p className="font-bold text-slate-900">
                          {app.job?.title || `Job ${app.jobId.slice(0, 8)}`}
                        </p>
                        {app.job?.department && (
                          <p className="text-xs text-slate-500">
                            {app.job.department} · {app.job.location}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {typeof app.aiMatchScore === 'number' && (
                          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-lg">
                            {Math.round(app.aiMatchScore)}% match
                          </span>
                        )}
                        <StatusBadge status={app.status} />
                        {!readOnlyAdmin && (
                          <>
                            <Link
                              to={`${APP_ROUTES.ASSESSMENTS}?jobId=${app.jobId}&candidateId=${candidate.id}`}
                              className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                            >
                              <ClipboardCheck className="h-3.5 w-3.5" /> Test
                            </Link>
                            <Link
                              to={`${APP_ROUTES.AI_INTERVIEWS}?jobId=${app.jobId}&candidateId=${candidate.id}`}
                              className="inline-flex items-center gap-1 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                            >
                              <Bot className="h-3.5 w-3.5" /> AI Interview
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RAG Assistant (HR Interactive, Admin Read-Only Notice) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                <h2 className="text-base font-bold text-slate-900">RAG Resume Assistant</h2>
              </div>
              <p className="text-xs text-slate-500 mb-3">
                {readOnlyAdmin
                  ? 'Available to HR Recruiters for interactive Q&A on parsed resume chunks.'
                  : "Ask questions grounded strictly in this candidate's uploaded resume chunks."}
              </p>

              {!readOnlyAdmin && (
                <>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => askRag(q)}
                        className="text-left text-[11px] rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 px-2.5 py-1.5 text-slate-700 transition"
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  <div className="flex-1 space-y-3 overflow-y-auto max-h-80 mb-3">
                    {ragHistory.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs space-y-1.5"
                      >
                        <p className="font-semibold text-slate-900">Q: {item.question}</p>
                        <p className="text-slate-700 leading-relaxed">{item.answer}</p>
                        {item.citations?.length > 0 && (
                          <p className="text-[11px] text-indigo-600">
                            Sources: {item.citations.map((c) => `Chunk #${c.chunkIndex}`).join(', ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      askRag();
                    }}
                    className="flex gap-2"
                  >
                    <input
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="Ask about skills or projects..."
                      className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs focus:border-indigo-600 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={asking}
                      className="rounded-xl bg-indigo-600 px-3 py-2 text-white hover:bg-indigo-700 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
