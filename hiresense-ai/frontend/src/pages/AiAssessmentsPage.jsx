import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Sparkles,
  Code2,
  CheckCircle2,
  Send,
  ClipboardList,
  Trash2,
  SlidersHorizontal,
  Award,
  Clock,
  Terminal,
} from 'lucide-react';
import { jobApi } from '../api/jobApi.js';
import { candidateApi } from '../api/candidateApi.js';
import { aiInterviewApi } from '../api/aiInterviewApi.js';
import { useToast } from '../context/ToastContext.jsx';
import { StatusBadge } from '../components/common/StatusBadge.jsx';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton.jsx';

export function AiAssessmentsPage() {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [jobId, setJobId] = useState(searchParams.get('jobId') || '');
  const [candidateId, setCandidateId] = useState(searchParams.get('candidateId') || '');
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('MEDIUM');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [mcqCount, setMcqCount] = useState(5);
  const [codingCount, setCodingCount] = useState(2);
  const [showCompilers, setShowCompilers] = useState(false);
  const [selectedLangs, setSelectedLangs] = useState([
    'javascript',
    'typescript',
    'python',
    'cpp',
    'c',
    'java',
    'go',
    'rust',
    'php',
    'ruby',
    'bash',
    'sql',
  ]);
  const [draftQuestions, setDraftQuestions] = useState([]);
  const [activeAssessmentId, setActiveAssessmentId] = useState('');

  useEffect(() => {
    const qJob = searchParams.get('jobId');
    const qCand = searchParams.get('candidateId');
    if (qJob) setJobId(qJob);
    if (qCand) setCandidateId(qCand);
  }, [searchParams]);

  const { data: jobsRes } = useQuery({ queryKey: ['jobs', { limit: 100 }], queryFn: () => jobApi.list({ limit: 100 }) });
  const { data: candidatesRes } = useQuery({
    queryKey: ['candidates', { limit: 100 }],
    queryFn: () => candidateApi.list({ limit: 100 }),
  });
  const { data: langsRes } = useQuery({
    queryKey: ['compiler-languages'],
    queryFn: () => aiInterviewApi.getCompilerLanguages(),
  });
  const { data: assessmentsRes, isLoading: listLoading } = useQuery({
    queryKey: ['hr-assessments'],
    queryFn: () => aiInterviewApi.listAssessments({ limit: 50 }),
  });
  const { data: activeAssessmentRes } = useQuery({
    queryKey: ['hr-assessment', activeAssessmentId],
    queryFn: () => aiInterviewApi.getAssessmentById(activeAssessmentId),
    enabled: Boolean(activeAssessmentId),
  });

  const languages = langsRes?.data || [];
  const jobs = jobsRes?.data || [];
  const candidates = candidatesRes?.data || [];
  const assessments = assessmentsRes?.data || [];
  const activeAssessment = activeAssessmentRes?.data;

  const pendingCount = assessments.filter((a) => a.status === 'ASSIGNED' || a.status === 'IN_PROGRESS').length;
  const evaluatedCount = assessments.filter((a) => a.status === 'EVALUATED').length;

  const filteredCandidates = jobId
    ? [...candidates].sort((a, b) => {
        const aApplied = (a.applications || []).some((app) => app.jobId === jobId) ? 0 : 1;
        const bApplied = (b.applications || []).some((app) => app.jobId === jobId) ? 0 : 1;
        return aApplied - bApplied;
      })
    : candidates;

  const generateMutation = useMutation({
    mutationFn: () =>
      aiInterviewApi.generateAssessment({
        jobId,
        candidateId: candidateId || undefined,
        mcqCount: Number(mcqCount),
        codingCount: Number(codingCount),
        difficulty,
        durationMinutes: Number(durationMinutes),
        allowedLanguages: selectedLangs,
      }),
    onSuccess: (res) => {
      setDraftQuestions(res.data?.questions || []);
      if (!title && res.data?.jobTitle) {
        setTitle(`${res.data.jobTitle} — Technical Assessment`);
      }
      showToast({ title: 'AI MCQ + Coding questions generated', type: 'success' });
    },
    onError: (err) =>
      showToast({ title: 'Generation failed', message: err.response?.data?.message, type: 'error' }),
  });

  const assignMutation = useMutation({
    mutationFn: () => {
      const selectedJob = jobs.find((j) => j.id === jobId);
      const selectedCandidate = candidates.find((c) => c.id === candidateId);
      const matchedApp = selectedCandidate?.applications?.find((a) => a.jobId === jobId);
      return aiInterviewApi.createAssessment({
        jobId,
        candidateId,
        applicationId: matchedApp?.id,
        title: title || `${selectedJob?.title || 'Role'} Assessment`,
        difficulty: difficulty === 'MIXED' ? 'MEDIUM' : difficulty,
        durationMinutes: Number(durationMinutes),
        allowedLanguages: selectedLangs,
        questions: draftQuestions,
      });
    },
    onSuccess: (res) => {
      setDraftQuestions([]);
      setActiveAssessmentId(res.data.id);
      queryClient.invalidateQueries({ queryKey: ['hr-assessments'] });
      showToast({
        title: 'Test assigned to candidate',
        message: 'It is now visible on the Candidate Portal.',
        type: 'success',
      });
    },
    onError: (err) =>
      showToast({ title: 'Failed to assign test', message: err.response?.data?.message, type: 'error' }),
  });

  const toggleLanguage = (langId) => {
    setSelectedLangs((prev) =>
      prev.includes(langId) ? (prev.length > 1 ? prev.filter((l) => l !== langId) : prev) : [...prev, langId]
    );
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-lg">
        <div className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> AI Assessment Studio
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              AI Assessments (MCQ + Coding Compiler)
            </h1>
            <p className="text-sm text-indigo-100/85">
              Generate role-tailored MCQ and coding tests from any JD, then assign them directly to candidates&apos; portals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-center min-w-[90px]">
              <p className="text-lg font-extrabold leading-none">{assessments.length}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Assigned</p>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-center min-w-[90px]">
              <p className="text-lg font-extrabold leading-none">{pendingCount}</p>
              <p className="text-[11px] text-indigo-200 mt-1">Pending</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/20 border border-emerald-300/30 px-4 py-2.5 text-center min-w-[90px]">
              <p className="text-lg font-extrabold leading-none text-emerald-200">{evaluatedCount}</p>
              <p className="text-[11px] text-emerald-100 mt-1">Evaluated</p>
            </div>
          </div>
        </div>
      </div>

      {/* Generator Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">Generate & Assign AI Test</h2>
            <p className="text-xs text-slate-500">Select a JD and candidate, configure question mix, then preview and assign.</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Terminal className="h-3.5 w-3.5" /> {selectedLangs.length} Compilers Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Target Job Description (JD)</label>
            <select
              value={jobId}
              onChange={(e) => setJobId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="">Select Job...</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} ({j.department})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Candidate</label>
            <select
              value={candidateId}
              onChange={(e) => setCandidateId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="">Select Candidate...</option>
              {filteredCandidates.map((c) => {
                const appliedForJob = jobId && (c.applications || []).some((a) => a.jobId === jobId);
                return (
                  <option key={c.id} value={c.id}>
                    {c.fullName} ({c.email}){appliedForJob ? ' ★ Applied' : ''}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Assessment Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Full Stack Coding & MCQ Test"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">MCQ Questions</label>
            <input
              type="number"
              min={0}
              max={20}
              value={mcqCount}
              onChange={(e) => setMcqCount(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Coding Problems</label>
            <input
              type="number"
              min={0}
              max={6}
              value={codingCount}
              onChange={(e) => setCodingCount(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="EASY">Easy</option>
              <option value="MEDIUM">Medium</option>
              <option value="HARD">Hard</option>
              <option value="MIXED">Mixed</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Duration (mins)</label>
            <input
              type="number"
              min={10}
              max={180}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="button"
            disabled={!jobId || generateMutation.isPending}
            onClick={() => generateMutation.mutate()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60 transition"
          >
            <Sparkles className="h-4 w-4" />
            {generateMutation.isPending ? 'Generating...' : 'Generate AI Test'}
          </button>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-700">
              Coding Compilers Enabled: <strong>{selectedLangs.length}</strong> of {languages.length || 12} (JS, TS, Python, C, C++, Java, Go, Rust, PHP, Ruby, Bash, SQL)
            </span>
            <button
              type="button"
              onClick={() => setShowCompilers((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {showCompilers ? 'Hide Compilers' : 'Customize'}
            </button>
          </div>
          {showCompilers && (
            <div className="mt-2.5 pt-2.5 border-t border-slate-200 space-y-2">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedLangs(languages.map((l) => l.id))}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Select All ({languages.length})
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {languages.map((lang) => {
                  const active = selectedLangs.includes(lang.id);
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => toggleLanguage(lang.id)}
                      className={`rounded-full px-2.5 py-1 text-xs font-medium border transition ${
                        active
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {lang.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {draftQuestions.length > 0 && (
          <div className="border-t border-slate-200 pt-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-slate-900">
                Preview Generated Questions ({draftQuestions.length})
              </p>
              <button
                type="button"
                disabled={!candidateId || assignMutation.isPending}
                onClick={() => assignMutation.mutate()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                {assignMutation.isPending ? 'Assigning...' : 'Assign Test to Candidate Portal'}
              </button>
            </div>

            {!candidateId && (
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5">
                Select a candidate above to assign this generated test to their Candidate Portal.
              </p>
            )}

            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {draftQuestions.map((q, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 uppercase">
                      {q.questionType === 'CODING' ? <Code2 className="h-3.5 w-3.5" /> : <ClipboardList className="h-3.5 w-3.5" />}
                      Q{idx + 1} · {q.questionType} · {q.difficulty} · {q.points} pts
                    </span>
                    <button
                      type="button"
                      onClick={() => setDraftQuestions((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-rose-600 hover:bg-rose-50 p-1 rounded"
                      title="Remove question"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="font-medium text-slate-900 whitespace-pre-wrap">{q.questionText}</p>
                  {q.questionType === 'MCQ' && Array.isArray(q.options) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                      {q.options.map((opt, optIdx) => (
                        <div
                          key={optIdx}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                            optIdx === q.correctOptionIndex
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </div>
                      ))}
                    </div>
                  )}
                  {q.questionType === 'CODING' && (
                    <div className="text-xs text-slate-600 space-y-1">
                      {q.constraints && <p><span className="font-semibold">Constraints:</span> {q.constraints}</p>}
                      <p>
                        <span className="font-semibold">Test Cases:</span> {q.testCases?.length || 0} (
                        {q.testCases?.filter((t) => !t.isHidden).length || 0} sample,{' '}
                        {q.testCases?.filter((t) => t.isHidden).length || 0} hidden)
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Assigned Assessments & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
          <h2 className="text-sm font-bold text-slate-900">Assigned Tests ({assessments.length})</h2>
          {listLoading ? (
            <LoadingSkeleton rows={3} />
          ) : assessments.length === 0 ? (
            <p className="text-xs text-slate-500 py-8 text-center">No assessments assigned yet.</p>
          ) : (
            <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
              {assessments.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setActiveAssessmentId(a.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition ${
                    activeAssessmentId === a.id
                      ? 'border-indigo-500 bg-indigo-50/70 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900 truncate">{a.title}</p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {a.candidateEmail || a.candidateId.slice(0, 8)} · {a.job?.title || 'Job'}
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
          )}
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {!activeAssessment ? (
            <div className="py-14 text-center text-slate-500 space-y-2">
              <CheckCircle2 className="h-10 w-10 mx-auto text-slate-300" />
              <p className="text-sm font-medium text-slate-700">Select an assigned test to inspect</p>
              <p className="text-xs text-slate-400">
                View MCQ answers, candidate source code, compiler test-case results, and AI code reviews.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{activeAssessment.title}</h2>
                  <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>{activeAssessment.candidateEmail || activeAssessment.candidateId}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {activeAssessment.durationMinutes} mins
                    </span>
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

              {activeAssessment.aiFeedback && (
                <div className="rounded-xl bg-gradient-to-r from-indigo-50 to-slate-50 border border-indigo-200 p-4 text-xs space-y-1">
                  <p className="font-bold text-indigo-900">
                    AI Evaluation Summary (MCQ: {activeAssessment.mcqScore ?? '—'}% | Coding:{' '}
                    {activeAssessment.codingScore ?? '—'}%)
                  </p>
                  <p className="text-indigo-800 leading-relaxed">{activeAssessment.aiFeedback}</p>
                </div>
              )}

              <div className="space-y-3">
                {(activeAssessment.questions || []).map((q) => {
                  const sub = q.submission;
                  return (
                    <div key={q.id} className="rounded-xl border border-slate-200 p-4 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-indigo-700 uppercase">
                          Q{q.orderIndex} · {q.questionType} ({q.points} pts)
                        </span>
                        {sub && (
                          <span className="font-bold text-emerald-700">
                            Earned: {sub.scoreEarned ?? 0}/{q.points}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{q.questionText}</p>
                      {q.questionType === 'MCQ' && sub && (
                        <p className="text-slate-600">
                          Candidate chose:{' '}
                          <strong>Option {String.fromCharCode(65 + (sub.selectedOptionIndex ?? 0))}</strong> (
                          {sub.isCorrect
                            ? 'Correct'
                            : `Incorrect — Correct: ${String.fromCharCode(65 + (q.correctOptionIndex ?? 0))}`}
                          )
                        </p>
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
                              {sub.aiCodeReview}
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
    </div>
  );
}
