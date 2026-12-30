import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  Send,
  FileDown,
  Sparkles,
  ClipboardCheck,
  Bot,
  Video,
  Check,
  ShieldCheck,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { candidateApi } from '../api/candidateApi.js';
import { aiResumeApi } from '../api/aiResumeApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { APPLICATION_STATUSES, isAdminRole } from '../constants/roles.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

const SUGGESTED_QUESTIONS = [
  "What is this candidate's experience with Node.js and PostgreSQL?",
  'Which projects demonstrate frontend or React experience?',
  'Summarize this candidate’s professional background.',
];

const STAGE_DOT_COLORS = {
  APPLIED: 'bg-slate-400',
  SCREENING: 'bg-indigo-500',
  SHORTLISTED: 'bg-emerald-500',
  INTERVIEWING: 'bg-sky-500',
  OFFER: 'bg-purple-500',
  HIRED: 'bg-teal-500',
  REJECTED: 'bg-rose-500',
};

export function CandidateDetailPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const readOnlyAdmin = isAdminRole(user?.role);
  const { candidateId } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState('');
  const [ragHistory, setRagHistory] = useState([]);
  const [asking, setAsking] = useState(false);

  const { data: candidateRes, isLoading } = useQuery({
    queryKey: ['candidate', candidateId],
    queryFn: () => candidateApi.getById(candidateId),
  });

  const { data: analysisRes } = useQuery({
    queryKey: ['candidate-analysis', candidateId],
    queryFn: () => aiResumeApi.getCandidateAnalysis(candidateId),
    retry: false,
  });

  const statusMutation = useMutation({
    mutationFn: ({ applicationId, status }) =>
      candidateApi.updateApplicationStatus(applicationId, { status }),
    onSuccess: (_res, vars) => {
      queryClient.invalidateQueries({ queryKey: ['candidate', candidateId] });
      queryClient.invalidateQueries({ queryKey: ['candidates'] });
      showToast({ title: `Pipeline stage updated to ${vars.status}`, type: 'success' });
    },
    onError: (err) => {
      showToast({
        title: 'Could not update pipeline stage',
        message: err.response?.data?.message || err.message,
        type: 'error',
      });
    },
  });

  const candidate = candidateRes?.data;
  const analysis = analysisRes?.data;
  const profile = analysis?.structuredProfile || {};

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
  if (!candidate) return <p className="text-sm text-slate-500">Candidate not found.</p>;

  const latestResume = candidate.resumes?.[0];
  const latestApp = candidate.applications?.[0];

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
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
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
              <a
                href={candidateApi.getDownloadUrl(candidate.id, latestResume.id)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-white text-slate-900 hover:bg-indigo-50 px-4 py-2.5 text-xs sm:text-sm font-bold shadow-sm transition"
              >
                <FileDown className="h-4 w-4 text-indigo-600" /> Download Resume PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Pipeline Stage Management + Hiring Actions Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Pipeline Stage &amp; Interview Actions
            </h2>
            <p className="text-xs text-slate-500">
              {readOnlyAdmin
                ? 'Viewing current candidate stage and recruitment progress (managed by HR recruiters).'
                : latestApp
                ? `Active application for ${latestApp.job?.title || `Job ${latestApp.jobId.slice(0, 8)}`} — update stage or launch assessments & AI interviews below.`
                : 'Inspect candidate details and resume evaluation.'}
            </p>
          </div>
          {typeof latestApp?.aiMatchScore === 'number' && (
            <span className="rounded-xl bg-indigo-50 border border-indigo-200 px-3.5 py-1.5 text-xs font-extrabold text-indigo-700">
              AI Match Score: {Math.round(latestApp.aiMatchScore)}%
            </span>
          )}
        </div>

        {/* Stage Selector Grid */}
        {latestApp && (
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {readOnlyAdmin ? 'Current Hiring Stage' : 'Move Pipeline Stage'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {Object.values(APPLICATION_STATUSES).map((stage) => {
                const isCurrent = latestApp.status === stage;
                const dot = STAGE_DOT_COLORS[stage] || 'bg-indigo-500';
                return (
                  <button
                    key={stage}
                    type="button"
                    disabled={readOnlyAdmin || statusMutation.isPending}
                    onClick={() => {
                      if (!isCurrent && !readOnlyAdmin) {
                        statusMutation.mutate({ applicationId: latestApp.id, status: stage });
                      }
                    }}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      isCurrent
                        ? 'border-indigo-400 bg-indigo-50 text-indigo-800 shadow-xs ring-2 ring-indigo-500/20'
                        : readOnlyAdmin
                        ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-default'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${dot}`} />
                      <span className="truncate">{stage.replace(/_/g, ' ')}</span>
                    </span>
                    {isCurrent && <Check className="h-3.5 w-3.5 text-indigo-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* HR Direct Hiring Action Cards */}
        {!readOnlyAdmin && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
            <Link
              to={
                latestApp
                  ? `${APP_ROUTES.ASSESSMENTS}?jobId=${latestApp.jobId}&candidateId=${candidate.id}`
                  : APP_ROUTES.ASSESSMENTS
              }
              className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/80 px-4 py-3 transition"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <ClipboardCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-emerald-900">Assign AI Coding Test</p>
                  <p className="text-[11px] text-emerald-700">MCQ &amp; 12-language compiler</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-emerald-600 shrink-0" />
            </Link>

            <Link
              to={
                latestApp
                  ? `${APP_ROUTES.AI_INTERVIEWS}?jobId=${latestApp.jobId}&candidateId=${candidate.id}`
                  : APP_ROUTES.AI_INTERVIEWS
              }
              className="flex items-center justify-between rounded-2xl border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/80 px-4 py-3 transition"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-indigo-900">Assign AI Video Interview</p>
                  <p className="text-[11px] text-indigo-700">Aria proctored JD + Resume bot</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-indigo-600 shrink-0" />
            </Link>

            <Link
              to={APP_ROUTES.VIDEO_INTERVIEWS}
              className="flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/70 hover:bg-sky-100/80 px-4 py-3 transition"
            >
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <Video className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-sky-900">Host Live Video Room</p>
                  <p className="text-[11px] text-sky-700">Multi-party recorded video call</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-sky-600 shrink-0" />
            </Link>
          </div>
        )}
      </div>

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
                <p className="text-xs font-semibold uppercase text-slate-500 mb-2">Extracted Skills</p>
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
    </div>
  );
}
