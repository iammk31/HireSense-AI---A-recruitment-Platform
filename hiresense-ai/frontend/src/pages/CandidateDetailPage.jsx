import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Send, FileDown, Sparkles, ClipboardCheck } from 'lucide-react';
import { candidateApi } from '../api/candidateApi.js';
import { aiResumeApi } from '../api/aiResumeApi.js';
import { APP_ROUTES } from '../constants/routes.js';
import { isAdminRole } from '../constants/roles.js';
import { useAuth } from '../context/AuthContext.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';

const SUGGESTED_QUESTIONS = [
  "What is this candidate's experience with Node.js and PostgreSQL?",
  'Which projects demonstrate frontend or React experience?',
  'Summarize this candidate’s professional background.',
];

export function CandidateDetailPage() {
  const { user } = useAuth();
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

  const candidate = candidateRes?.data;
  const analysis = analysisRes?.data;
  const profile = analysis?.structuredProfile || {};

  const askRag = async (qText) => {
    const prompt = (qText || question).trim();
    if (!prompt) return;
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

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate(APP_ROUTES.CANDIDATES)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Candidates
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{candidate.fullName}</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {candidate.currentTitle || 'Candidate'} · {candidate.email}
            {candidate.phone ? ` · ${candidate.phone}` : ''}
          </p>
        </div>
        {latestResume && (
          <a
            href={candidateApi.getDownloadUrl(candidate.id, latestResume.id)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <FileDown className="h-4 w-4" /> View Resume
          </a>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 mb-2">AI Executive Summary</h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              {analysis?.aiSummary || 'Resume analysis is pending or unavailable.'}
            </p>
            {profile.technicalSkills?.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase text-slate-500 mb-2">Extracted Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.technicalSkills.map((skill) => (
                    <span key={skill} className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {profile.experience?.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900 mb-3">Work Experience</h2>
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

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 mb-3">Application History</h2>
            <div className="space-y-2">
              {(candidate.applications || []).map((app) => (
                <div key={app.id} className="flex flex-wrap items-center justify-between gap-2 text-sm border border-slate-100 rounded-lg p-3">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {app.job?.title || `Job ${app.jobId.slice(0, 8)}`}
                    </p>
                    {app.job?.department && (
                      <p className="text-xs text-slate-500">
                        {app.job.department} · {app.job.location}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5">
                    {typeof app.aiMatchScore === 'number' && (
                      <span className="text-xs font-semibold text-indigo-600">{Math.round(app.aiMatchScore)}% match</span>
                    )}
                    <StatusBadge status={app.status} />
                    {!readOnlyAdmin && (
                      <Link
                        to={`${APP_ROUTES.ASSESSMENTS}?jobId=${app.jobId}&candidateId=${candidate.id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" /> Assign AI Test
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            <h2 className="text-base font-semibold text-slate-900">RAG Resume Assistant</h2>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            Ask questions grounded strictly in this candidate&apos;s uploaded resume chunks.
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => askRag(q)}
                className="text-left text-[11px] rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 px-2.5 py-1.5 text-slate-700"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto max-h-80 mb-3">
            {ragHistory.map((item, idx) => (
              <div key={idx} className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs space-y-1.5">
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
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-indigo-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={asking}
              className="rounded-lg bg-indigo-600 px-3 py-2 text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
