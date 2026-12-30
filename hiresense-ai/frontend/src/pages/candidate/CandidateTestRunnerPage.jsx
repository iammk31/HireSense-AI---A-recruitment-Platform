import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  FlaskConical,
  Send,
  Clock,
  CheckCircle2,
  Terminal,
  RotateCcw,
  Lock,
  Code2,
  ListChecks,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { APP_ROUTES } from '../../constants/routes.js';
import { useToast } from '../../context/ToastContext.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';

function detectLanguageFromSource(sourceCode, fallback = 'javascript') {
  const code = String(sourceCode || '').trim();
  if (!code) return fallback;
  if (/^\s*<\?php/i.test(code)) return 'php';
  if (/^\s*#!/m.test(code) && /\b(bash|sh)\b/.test(code.split('\n')[0] || '')) return 'bash';
  if (
    /#\s*include\s*<(iostream|bits\/stdc\+\+\.h|vector|string|algorithm|map|unordered_map|set|queue|stack|cmath|cstring|cstdio|cstdlib)>/i.test(
      code
    ) ||
    /\busing\s+namespace\s+std\b/.test(code) ||
    /\b(std::|cout\s*<<|cin\s*>>)/.test(code)
  ) {
    return 'cpp';
  }
  if (
    /#\s*include\s*<(stdio\.h|stdlib\.h|string\.h|math\.h)>/i.test(code) &&
    /\b(printf|scanf)\s*\(/.test(code)
  ) {
    return 'c';
  }
  if (/\bpublic\s+static\s+void\s+main\s*\(/.test(code) || /\bSystem\.out\.print/.test(code)) {
    return 'java';
  }
  if (/\bpackage\s+main\b/.test(code) && /\bfunc\s+main\s*\(/.test(code)) return 'go';
  if (/\bfn\s+main\s*\(/.test(code) && /\bprintln!\s*\(/.test(code)) return 'rust';
  if (
    /^\s*(SELECT|WITH|CREATE\s+TABLE|INSERT\s+INTO)\b/im.test(code) &&
    !/\b(const|let|var|function|def|#include)\b/.test(code)
  ) {
    return 'sql';
  }
  if (
    /\bdef\s+[a-zA-Z_]\w*\s*\([^)]*\)\s*:/.test(code) ||
    (/\bimport\s+sys\b/.test(code) && /\bsys\.stdin\b/.test(code))
  ) {
    return 'python';
  }
  return fallback;
}

export function CandidateTestRunnerPage() {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [activeSection, setActiveSection] = useState('MCQ'); // 'MCQ' | 'CODING'
  const [sectionInitialized, setSectionInitialized] = useState(false);
  const [mcqIdx, setMcqIdx] = useState(0);
  const [codingIdx, setCodingIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [codingAnswers, setCodingAnswers] = useState({});
  const [stdinInput, setStdinInput] = useState('');
  const [compilerOutput, setCompilerOutput] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(null);

  const { data: testRes, isLoading } = useQuery({
    queryKey: ['portal-assessment', assessmentId],
    queryFn: () => aiInterviewApi.getPortalAssessmentById(assessmentId),
  });

  const { data: langsRes } = useQuery({
    queryKey: ['compiler-languages'],
    queryFn: () => aiInterviewApi.getCompilerLanguages(),
  });

  const assessment = testRes?.data;
  const allLanguages = useMemo(() => langsRes?.data || [], [langsRes]);
  const questions = assessment?.questions || [];
  const mcqQuestions = useMemo(
    () => questions.filter((q) => q.questionType === 'MCQ'),
    [questions]
  );
  const codingQuestions = useMemo(
    () => questions.filter((q) => q.questionType === 'CODING'),
    [questions]
  );

  const isSubmitted = assessment?.status === 'EVALUATED' || assessment?.status === 'SUBMITTED';

  // Auto-mark test as started when opened in ASSIGNED status
  useEffect(() => {
    if (!assessment) return;
    if (assessment.status === 'ASSIGNED') {
      aiInterviewApi
        .startPortalAssessment(assessmentId)
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ['portal-assessment', assessmentId] });
        })
        .catch(() => {});
    }
  }, [assessment, assessmentId, queryClient]);

  // Set starting section cleanly (always MCQ first if any MCQs exist)
  useEffect(() => {
    if (!assessment || questions.length === 0 || sectionInitialized) return;
    setActiveSection(mcqQuestions.length > 0 ? 'MCQ' : 'CODING');
    setSectionInitialized(true);
  }, [assessment, questions.length, mcqQuestions.length, sectionInitialized]);

  // Initialize coding editor state from starterCode or saved submission
  useEffect(() => {
    if (!assessment || questions.length === 0) return;
    const allowed =
      Array.isArray(assessment.allowedLanguages) && assessment.allowedLanguages.length > 0
        ? assessment.allowedLanguages
        : ['javascript', 'python', 'cpp', 'java'];
    const defaultLang = allowed[0] || 'javascript';

    setCodingAnswers((prev) => {
      const next = { ...prev };
      for (const q of questions) {
        if (q.questionType === 'CODING' && !next[q.id]) {
          const savedLang = q.submission?.language || defaultLang;
          const savedCode = q.submission?.sourceCode ?? (q.starterCode?.[savedLang] || '');
          next[q.id] = { language: savedLang, sourceCode: savedCode };
        }
      }
      return next;
    });

    if (!isSubmitted && remainingSeconds === null) {
      const started = assessment.startedAt ? new Date(assessment.startedAt).getTime() : Date.now();
      const totalMs = (assessment.durationMinutes || 45) * 60 * 1000;
      const left = Math.max(0, Math.floor((started + totalMs - Date.now()) / 1000));
      setRemainingSeconds(left);
    }
  }, [assessment, questions, remainingSeconds, isSubmitted]);

  useEffect(() => {
    if (remainingSeconds === null || remainingSeconds <= 0 || isSubmitted) return;
    const timer = setInterval(() => {
      setRemainingSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [remainingSeconds, isSubmitted]);

  const activeQuestion =
    activeSection === 'MCQ'
      ? mcqQuestions[mcqIdx] || mcqQuestions[0]
      : codingQuestions[codingIdx] || codingQuestions[0];

  const runCompilerMutation = useMutation({
    mutationFn: ({ runTests }) => {
      const current = codingAnswers[activeQuestion.id] || {};
      const src = current.sourceCode || '';
      const detectedLang = detectLanguageFromSource(src, current.language);
      const effectiveLang = detectedLang !== current.language ? detectedLang : current.language;
      if (effectiveLang !== current.language) {
        setCodingAnswers((prev) => ({
          ...prev,
          [activeQuestion.id]: {
            ...(prev[activeQuestion.id] || {}),
            language: effectiveLang,
            sourceCode: src,
          },
        }));
      }
      const sampleCases = (activeQuestion.testCases || []).filter((t) => !t.isHidden);
      return aiInterviewApi.runCompiler({
        language: effectiveLang,
        sourceCode: src,
        stdin: stdinInput,
        ...(runTests && sampleCases.length > 0 ? { testCases: sampleCases } : {}),
      });
    },
    onSuccess: (res) => {
      setCompilerOutput(res.data);
    },
    onError: (err) => {
      showToast({ title: 'Compiler error', message: err.response?.data?.message, type: 'error' });
    },
  });

  const submitMutation = useMutation({
    mutationFn: () => {
      const mcqPayload = Object.entries(mcqAnswers).map(([questionId, selectedOptionIndex]) => ({
        questionId,
        selectedOptionIndex,
      }));
      const codingPayload = Object.entries(codingAnswers).map(([questionId, val]) => ({
        questionId,
        language: detectLanguageFromSource(val.sourceCode, val.language),
        sourceCode: val.sourceCode || '',
      }));
      return aiInterviewApi.submitPortalAssessment(assessmentId, {
        mcqAnswers: mcqPayload,
        codingAnswers: codingPayload,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portal-assessment', assessmentId] });
      queryClient.invalidateQueries({ queryKey: ['portal-assessments'] });
      showToast({
        title: 'Assessment submitted!',
        message: 'Thank you for completing the assessment. Your responses have been sent to HR.',
        type: 'success',
      });
    },
    onError: (err) => {
      showToast({ title: 'Submission failed', message: err.response?.data?.message, type: 'error' });
    },
  });

  if (isLoading) return <LoadingSkeleton rows={6} />;
  if (!assessment) return <p className="text-sm text-slate-500">Assessment not found.</p>;

  // Show clean Thank You confirmation page once submitted (no marks or grades shown to candidate)
  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto mt-8 space-y-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 text-center shadow-lg space-y-5">
          <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/25">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold text-emerald-700">
              Assessment Submitted Successfully
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Thank You for Completing Your Assessment!
            </h1>
            <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              Your responses for <strong>{assessment.title}</strong>
              {assessment.job?.title ? ` (${assessment.job.title})` : ''} have been securely
              recorded and shared with the hiring team for review.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 text-xs text-slate-600 space-y-1 max-w-md mx-auto">
            <p className="font-semibold text-slate-800">What happens next?</p>
            <p>
              Our recruiters will review your submission and reach out via email or the Candidate
              Portal regarding next steps in the hiring process.
            </p>
            {assessment.submittedAt && (
              <p className="text-[11px] text-slate-400 pt-1">
                Submitted on {new Date(assessment.submittedAt).toLocaleString()}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate(APP_ROUTES.CANDIDATE_TESTS)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 shadow-sm transition"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Assessments
            </button>
            <button
              type="button"
              onClick={() => navigate(APP_ROUTES.CANDIDATE_APPLICATIONS)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              View Applied JDs <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const allowedLangSet = new Set(
    Array.isArray(assessment.allowedLanguages) && assessment.allowedLanguages.length > 0
      ? assessment.allowedLanguages
      : allLanguages.map((l) => l.id)
  );
  const availableLanguages = allLanguages.filter((l) => allowedLangSet.has(l.id));

  const formatTimer = (secs) => {
    if (secs === null) return '--:--';
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const isMcqAnswered = (q) =>
    mcqAnswers[q.id] !== undefined || q.submission?.selectedOptionIndex !== undefined;
  const mcqAnsweredCount = mcqQuestions.filter(isMcqAnswered).length;
  const allMcqCompleted = mcqQuestions.length === 0 || mcqAnsweredCount === mcqQuestions.length;
  const codingUnlocked = allMcqCompleted;

  const isCodingEdited = (q) => Boolean(codingAnswers[q.id]?.sourceCode?.trim());
  const codingCountDone = codingQuestions.filter(isCodingEdited).length;

  const currentCoding =
    activeQuestion?.questionType === 'CODING' ? codingAnswers[activeQuestion.id] || {} : null;

  const handleEnterCodingSection = () => {
    if (!codingUnlocked) {
      showToast({
        title: 'Complete Section 1 (MCQ) first',
        message: `Please answer all ${mcqQuestions.length} MCQ questions (${mcqAnsweredCount}/${mcqQuestions.length} done) before starting the Coding section.`,
        type: 'error',
      });
      return;
    }
    setActiveSection('CODING');
    setCompilerOutput(null);
  };

  const canSubmitAssessment =
    mcqQuestions.length === 0
      ? true
      : activeSection === 'CODING' || (codingQuestions.length === 0 && allMcqCompleted);

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Header Bar with Section Stepper & Horizontal Question Navigation */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-200">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(APP_ROUTES.CANDIDATE_TESTS)}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 shrink-0"
              title="Back to Assessments"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                {assessment.title}
              </h1>
              <p className="text-xs text-slate-500 truncate">
                {assessment.job?.title || 'Technical Assessment'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge status={assessment.status} />
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800">
              <Clock className="h-3.5 w-3.5 text-indigo-600" />
              {formatTimer(remainingSeconds)}
            </div>
            <button
              type="button"
              disabled={submitMutation.isPending || !canSubmitAssessment}
              title={
                !canSubmitAssessment
                  ? 'Complete MCQs and enter Coding section before final submission'
                  : 'Submit final assessment'
              }
              onClick={() => submitMutation.mutate()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50 transition shadow-sm"
            >
              <Send className="h-3.5 w-3.5" />
              {submitMutation.isPending ? 'Submitting...' : 'Submit Assessment'}
            </button>
          </div>
        </div>

        {/* Section Stepper (Section 1: MCQ -> Section 2: Coding) + Question Pills Inside Header */}
        <div className="px-5 py-3 bg-slate-50/80 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {mcqQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setActiveSection('MCQ');
                  setCompilerOutput(null);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold border transition ${
                  activeSection === 'MCQ'
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : allMcqCompleted
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {allMcqCompleted && activeSection !== 'MCQ' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <ListChecks className="h-4 w-4" />
                )}
                <span>Section 1 · MCQ</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    activeSection === 'MCQ'
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {mcqAnsweredCount}/{mcqQuestions.length}
                </span>
              </button>
            )}

            {mcqQuestions.length > 0 && codingQuestions.length > 0 && (
              <ArrowRight className="h-4 w-4 text-slate-400 shrink-0 hidden sm:inline" />
            )}

            {codingQuestions.length > 0 && (
              <button
                type="button"
                onClick={handleEnterCodingSection}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold border transition ${
                  activeSection === 'CODING'
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                    : codingUnlocked
                    ? 'bg-white border-indigo-200 text-indigo-700 hover:bg-indigo-50'
                    : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                {codingUnlocked ? <Code2 className="h-4 w-4" /> : <Lock className="h-3.5 w-3.5" />}
                <span>Section {mcqQuestions.length > 0 ? '2' : '1'} · Coding Test</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    activeSection === 'CODING'
                      ? 'bg-white/20 text-white'
                      : codingUnlocked
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {codingUnlocked ? `${codingCountDone}/${codingQuestions.length}` : 'Locked'}
                </span>
              </button>
            )}

            {mcqQuestions.length > 0 && codingQuestions.length > 0 && !codingUnlocked && (
              <span className="text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                Answer all MCQs ({mcqAnsweredCount}/{mcqQuestions.length}) to unlock Coding Test
              </span>
            )}
          </div>

          {/* Horizontal Question Step Pills Inside Header (No Side Panel) */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-200/80">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5">
              {activeSection === 'MCQ' ? 'MCQ Questions:' : 'Coding Challenges:'}
            </span>
            {activeSection === 'MCQ'
              ? mcqQuestions.map((q, idx) => {
                  const answered = isMcqAnswered(q);
                  const isCurrent = mcqIdx === idx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setMcqIdx(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold border transition ${
                        isCurrent
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                          : answered
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>Q{idx + 1}</span>
                      {answered && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                    </button>
                  );
                })
              : codingQuestions.map((q, idx) => {
                  const edited = isCodingEdited(q);
                  const isCurrent = codingIdx === idx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCodingIdx(idx);
                        setCompilerOutput(null);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold border transition ${
                        isCurrent
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                          : edited
                          ? 'bg-indigo-50 border-indigo-200 text-indigo-800 hover:bg-indigo-100'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Problem {idx + 1}</span>
                    </button>
                  );
                })}
          </div>
        </div>
      </div>

      {/* Full-Width Active Section Content */}
      {activeSection === 'MCQ' && activeQuestion && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase text-indigo-600">
              Section 1 · MCQ Question {mcqIdx + 1} of {mcqQuestions.length} ·{' '}
              {activeQuestion.difficulty}
            </span>
            {activeQuestion.topic && (
              <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-600">
                {activeQuestion.topic}
              </span>
            )}
          </div>

          <p className="text-base font-semibold text-slate-900 whitespace-pre-wrap leading-relaxed">
            {activeQuestion.questionText}
          </p>

          <div className="space-y-2.5">
            {(activeQuestion.options || []).map((opt, optIdx) => {
              const chosen =
                mcqAnswers[activeQuestion.id] ?? activeQuestion.submission?.selectedOptionIndex;
              const isSelected = chosen === optIdx;

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() =>
                    setMcqAnswers((prev) => ({ ...prev, [activeQuestion.id]: optIdx }))
                  }
                  className={`w-full text-left rounded-xl border p-3.5 text-sm transition flex items-center justify-between ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <span>
                    <strong className="mr-2">{String.fromCharCode(65 + optIdx)}.</strong>
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Footer Navigation Between MCQs & Unlock Coding CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              disabled={mcqIdx === 0}
              onClick={() => setMcqIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Previous MCQ
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {mcqIdx < mcqQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setMcqIdx((i) => Math.min(mcqQuestions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  Next MCQ <ChevronRight className="h-4 w-4" />
                </button>
              ) : null}

              {codingQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={handleEnterCodingSection}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold transition shadow-sm ${
                    codingUnlocked
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {codingUnlocked ? (
                    <>
                      Complete MCQ &amp; Start Coding Test <ArrowRight className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" /> Answer All MCQs to Start Coding
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {activeSection === 'CODING' && activeQuestion && currentCoding && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase text-indigo-600">
                Section {mcqQuestions.length > 0 ? '2' : '1'} · Coding Problem {codingIdx + 1} of{' '}
                {codingQuestions.length} · {activeQuestion.difficulty}
              </span>
              {activeQuestion.topic && (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                  {activeQuestion.topic}
                </span>
              )}
            </div>

            <p className="text-sm font-medium text-slate-900 whitespace-pre-wrap leading-relaxed">
              {activeQuestion.questionText}
            </p>

            {activeQuestion.constraints && (
              <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200">
                <strong>Constraints:</strong> {activeQuestion.constraints}
              </p>
            )}

            {Array.isArray(activeQuestion.testCases) && activeQuestion.testCases.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                {activeQuestion.testCases.map((tc, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs space-y-1"
                  >
                    <p className="font-semibold text-slate-700">Sample Case #{i + 1}</p>
                    <p className="font-mono text-[11px] text-slate-600">
                      Input: {tc.input || '(empty)'}
                    </p>
                    <p className="font-mono text-[11px] text-slate-800">
                      Expected: {tc.expectedOutput}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 overflow-hidden shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-indigo-400" />
                <select
                  value={currentCoding.language}
                  onChange={(e) => {
                    const nextLang = e.target.value;
                    const prevLang = currentCoding.language;
                    const curCode = (currentCoding.sourceCode || '').trim();
                    const prevTemplate = (
                      activeQuestion.starterCode?.[prevLang] ||
                      availableLanguages.find((l) => l.id === prevLang)?.defaultCode ||
                      ''
                    ).trim();
                    const nextTemplate =
                      activeQuestion.starterCode?.[nextLang] ||
                      availableLanguages.find((l) => l.id === nextLang)?.defaultCode ||
                      '';
                    const shouldReplaceWithTemplate = !curCode || curCode === prevTemplate;
                    setCodingAnswers((prev) => ({
                      ...prev,
                      [activeQuestion.id]: {
                        language: nextLang,
                        sourceCode: shouldReplaceWithTemplate
                          ? nextTemplate
                          : currentCoding.sourceCode,
                      },
                    }));
                  }}
                  className="rounded-lg bg-slate-800 border border-slate-700 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  {availableLanguages.map((lang) => (
                    <option key={lang.id} value={lang.id}>
                      {lang.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    const lang = currentCoding.language;
                    const template =
                      activeQuestion.starterCode?.[lang] ||
                      availableLanguages.find((l) => l.id === lang)?.defaultCode ||
                      '';
                    setCodingAnswers((prev) => ({
                      ...prev,
                      [activeQuestion.id]: { ...currentCoding, sourceCode: template },
                    }));
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-[11px] text-slate-300 hover:bg-slate-800"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={runCompilerMutation.isPending}
                  onClick={() => runCompilerMutation.mutate({ runTests: false })}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 disabled:opacity-60"
                >
                  <Play className="h-3.5 w-3.5 text-emerald-400" />
                  Run Custom Input
                </button>
                <button
                  type="button"
                  disabled={runCompilerMutation.isPending}
                  onClick={() => runCompilerMutation.mutate({ runTests: true })}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  {runCompilerMutation.isPending ? 'Running...' : 'Run Sample Tests'}
                </button>
              </div>
            </div>

            <textarea
              rows={14}
              spellCheck={false}
              value={currentCoding.sourceCode}
              onChange={(e) => {
                const nextCode = e.target.value;
                const detectedLang = detectLanguageFromSource(nextCode, currentCoding.language);
                const nextLang =
                  detectedLang !== currentCoding.language &&
                  availableLanguages.some((l) => l.id === detectedLang)
                    ? detectedLang
                    : currentCoding.language;
                setCodingAnswers((prev) => ({
                  ...prev,
                  [activeQuestion.id]: { language: nextLang, sourceCode: nextCode },
                }));
              }}
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault();
                  const start = e.target.selectionStart;
                  const end = e.target.selectionEnd;
                  const val = currentCoding.sourceCode || '';
                  const nextVal = val.slice(0, start) + '  ' + val.slice(end);
                  setCodingAnswers((prev) => ({
                    ...prev,
                    [activeQuestion.id]: { ...currentCoding, sourceCode: nextVal },
                  }));
                  requestAnimationFrame(() => {
                    e.target.selectionStart = e.target.selectionEnd = start + 2;
                  });
                }
              }}
              className="w-full bg-slate-950 text-slate-100 font-mono text-xs p-4 focus:outline-none leading-relaxed resize-y"
            />

            <div className="border-t border-slate-800 px-4 py-3 bg-slate-900/60">
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                Custom Standard Input (stdin)
              </label>
              <textarea
                rows={2}
                value={stdinInput}
                onChange={(e) => setStdinInput(e.target.value)}
                placeholder="Enter custom input for Run Custom Input..."
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-1.5 font-mono text-xs text-slate-200 focus:outline-none"
              />
            </div>
          </div>

          {compilerOutput && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3 text-xs">
              {(() => {
                const out = compilerOutput;
                if (out.results) {
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">
                          Sample Test Results: {out.passedCount}/{out.totalCount} Passed
                        </span>
                      </div>
                      {out.compileError && (
                        <pre className="rounded-lg bg-rose-950 text-rose-200 p-3 overflow-x-auto">
                          {out.compileError}
                        </pre>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {out.results.map((r) => (
                          <div
                            key={r.index}
                            className={`rounded-lg border p-2.5 space-y-1 ${
                              r.passed
                                ? 'border-emerald-200 bg-emerald-50'
                                : 'border-rose-200 bg-rose-50'
                            }`}
                          >
                            <div className="flex items-center justify-between font-semibold">
                              <span>Sample Case #{r.index}</span>
                              <span>
                                {r.passed ? 'PASSED' : 'FAILED'} ({r.executionTimeMs}ms)
                              </span>
                            </div>
                            <p className="font-mono text-[11px]">Expected: {r.expectedOutput}</p>
                            <p className="font-mono text-[11px]">Actual: {r.actualOutput}</p>
                            {r.stderr && (
                              <p className="font-mono text-[11px] text-rose-700">{r.stderr}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                return (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">
                        Compiler Output ({out.language}) · {out.executionTimeMs}ms
                      </span>
                      <span className={out.ok ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                        {out.ok ? 'Exit 0' : `Exit ${out.exitCode}`}
                      </span>
                    </div>
                    {out.compileError && (
                      <pre className="rounded-lg bg-rose-950 text-rose-200 p-3 overflow-x-auto">
                        {out.compileError}
                      </pre>
                    )}
                    {out.stdout && (
                      <pre className="rounded-lg bg-slate-900 text-emerald-300 p-3 overflow-x-auto">
                        {out.stdout}
                      </pre>
                    )}
                    {out.stderr && (
                      <pre className="rounded-lg bg-rose-950 text-rose-200 p-3 overflow-x-auto">
                        {out.stderr}
                      </pre>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* Coding Footer Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {mcqQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveSection('MCQ');
                    setCompilerOutput(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" /> Review MCQs
                </button>
              )}
              {codingIdx > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCodingIdx((i) => Math.max(0, i - 1));
                    setCompilerOutput(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous Problem
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {codingIdx < codingQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setCodingIdx((i) => Math.min(codingQuestions.length - 1, i + 1));
                    setCompilerOutput(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  Next Coding Problem <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={submitMutation.isPending}
                  onClick={() => submitMutation.mutate()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 shadow-sm"
                >
                  <Send className="h-3.5 w-3.5" />
                  {submitMutation.isPending ? 'Submitting...' : 'Submit Assessment'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
