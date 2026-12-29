import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  Play,
  FlaskConical,
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  Terminal,
  RotateCcw,
} from 'lucide-react';
import { aiInterviewApi } from '../../api/aiInterviewApi.js';
import { APP_ROUTES } from '../../constants/routes.js';
import { useToast } from '../../context/ToastContext.jsx';
import { LoadingSkeleton } from '../../components/common/LoadingSkeleton.jsx';
import { StatusBadge } from '../../components/common/StatusBadge.jsx';

export function CandidateTestRunnerPage() {
  const { assessmentId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const queryClient = useQueryClient();

  const [activeIdx, setActiveIdx] = useState(0);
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
  const activeQuestion = questions[activeIdx];
  const isEvaluated = assessment?.status === 'EVALUATED' || assessment?.status === 'SUBMITTED';

  // Auto-mark test as started when opened in ASSIGNED status
  useEffect(() => {
    if (!assessment) return;
    if (assessment.status === 'ASSIGNED') {
      aiInterviewApi.startPortalAssessment(assessmentId).then(() => {
        queryClient.invalidateQueries({ queryKey: ['portal-assessment', assessmentId] });
      }).catch(() => {});
    }
  }, [assessment, assessmentId, queryClient]);

  // Initialize coding editor state from starterCode or saved submission
  useEffect(() => {
    if (!assessment || questions.length === 0) return;
    const allowed = Array.isArray(assessment.allowedLanguages) && assessment.allowedLanguages.length > 0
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

    if (assessment.status !== 'EVALUATED' && remainingSeconds === null) {
      const started = assessment.startedAt ? new Date(assessment.startedAt).getTime() : Date.now();
      const totalMs = (assessment.durationMinutes || 45) * 60 * 1000;
      const left = Math.max(0, Math.floor((started + totalMs - Date.now()) / 1000));
      setRemainingSeconds(left);
    }
  }, [assessment, questions, remainingSeconds]);

  useEffect(() => {
    if (remainingSeconds === null || remainingSeconds <= 0 || isEvaluated) return;
    const timer = setInterval(() => {
      setRemainingSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [remainingSeconds, isEvaluated]);

  const runCompilerMutation = useMutation({
    mutationFn: ({ runTests }) => {
      const current = codingAnswers[activeQuestion.id] || {};
      const sampleCases = (activeQuestion.testCases || []).filter((t) => !t.isHidden);
      return aiInterviewApi.runCompiler({
        language: current.language,
        sourceCode: current.sourceCode || '',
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
        language: val.language,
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
        title: 'Assessment submitted & graded!',
        message: 'MCQs and all coding test cases have been evaluated.',
        type: 'success',
      });
    },
    onError: (err) => {
      showToast({ title: 'Submission failed', message: err.response?.data?.message, type: 'error' });
    },
  });

  if (isLoading) return <LoadingSkeleton rows={6} />;
  if (!assessment) return <p className="text-sm text-slate-500">Assessment not found.</p>;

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

  const currentCoding = activeQuestion?.questionType === 'CODING' ? codingAnswers[activeQuestion.id] || {} : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(APP_ROUTES.CANDIDATE_TESTS)}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-base font-bold text-slate-900">{assessment.title}</h1>
            <p className="text-xs text-slate-500">{assessment.job?.title || 'Technical Assessment'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge status={assessment.status} />
          {!isEvaluated && (
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800">
              <Clock className="h-3.5 w-3.5 text-indigo-600" />
              {formatTimer(remainingSeconds)}
            </div>
          )}
          {!isEvaluated && (
            <button
              type="button"
              disabled={submitMutation.isPending}
              onClick={() => submitMutation.mutate()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {submitMutation.isPending ? 'Grading & Submitting...' : 'Submit Assessment'}
            </button>
          )}
        </div>
      </div>

      {isEvaluated && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 text-sm">
            <p className="font-bold text-emerald-900">
              Assessment Evaluated — Overall Score: {assessment.totalScore}% (MCQ: {assessment.mcqScore ?? '—'}% | Coding:{' '}
              {assessment.codingScore ?? '—'}%)
            </p>
            {assessment.aiFeedback && <p className="text-xs text-emerald-800">{assessment.aiFeedback}</p>}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2 h-fit">
          <p className="text-xs font-semibold uppercase text-slate-500 mb-2">Questions ({questions.length})</p>
          {questions.map((q, idx) => {
            const answered =
              q.questionType === 'MCQ'
                ? mcqAnswers[q.id] !== undefined || q.submission?.selectedOptionIndex !== undefined
                : Boolean(codingAnswers[q.id]?.sourceCode?.trim());
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setCompilerOutput(null);
                }}
                className={`w-full text-left rounded-xl border p-2.5 text-xs transition flex items-center justify-between ${
                  activeIdx === idx
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span>
                  Q{q.orderIndex} · {q.questionType}
                </span>
                <span className="text-[11px]">
                  {isEvaluated && q.submission
                    ? `${q.submission.scoreEarned ?? 0}/${q.points}`
                    : answered
                    ? '●'
                    : `${q.points}p`}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-9 space-y-4">
          {activeQuestion && activeQuestion.questionType === 'MCQ' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-indigo-600">
                  Question {activeQuestion.orderIndex} · MCQ · {activeQuestion.difficulty} · {activeQuestion.points} pts
                </span>
                {activeQuestion.topic && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                    {activeQuestion.topic}
                  </span>
                )}
              </div>

              <p className="text-base font-semibold text-slate-900 whitespace-pre-wrap">{activeQuestion.questionText}</p>

              <div className="space-y-2.5 pt-2">
                {(activeQuestion.options || []).map((opt, optIdx) => {
                  const chosen =
                    mcqAnswers[activeQuestion.id] ?? activeQuestion.submission?.selectedOptionIndex;
                  const isSelected = chosen === optIdx;
                  const isCorrectOpt = isEvaluated && activeQuestion.correctOptionIndex === optIdx;
                  const isWrongSelected = isEvaluated && isSelected && !isCorrectOpt;

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isEvaluated}
                      onClick={() =>
                        setMcqAnswers((prev) => ({ ...prev, [activeQuestion.id]: optIdx }))
                      }
                      className={`w-full text-left rounded-xl border p-3.5 text-sm transition flex items-center justify-between ${
                        isCorrectOpt
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : isWrongSelected
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : isSelected
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <span>
                        <strong className="mr-2">{String.fromCharCode(65 + optIdx)}.</strong>
                        {opt}
                      </span>
                      {isCorrectOpt && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                      {isWrongSelected && <XCircle className="h-4 w-4 text-rose-600" />}
                    </button>
                  );
                })}
              </div>

              {isEvaluated && activeQuestion.explanation && (
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700">
                  <strong>Explanation:</strong> {activeQuestion.explanation}
                </div>
              )}
            </div>
          )}

          {activeQuestion && activeQuestion.questionType === 'CODING' && currentCoding && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-indigo-600">
                    Question {activeQuestion.orderIndex} · Coding Challenge · {activeQuestion.difficulty} ·{' '}
                    {activeQuestion.points} pts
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
                      <div key={i} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs space-y-1">
                        <p className="font-semibold text-slate-700">
                          {tc.isHidden ? `Hidden Test #${i + 1}` : `Sample Case #${i + 1}`}
                        </p>
                        <p className="font-mono text-[11px] text-slate-600">Input: {tc.input || '(empty)'}</p>
                        <p className="font-mono text-[11px] text-slate-800">Expected: {tc.expectedOutput}</p>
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
                      disabled={isEvaluated}
                      value={currentCoding.language}
                      onChange={(e) => {
                        const nextLang = e.target.value;
                        const template =
                          activeQuestion.starterCode?.[nextLang] ||
                          availableLanguages.find((l) => l.id === nextLang)?.defaultCode ||
                          '';
                        setCodingAnswers((prev) => ({
                          ...prev,
                          [activeQuestion.id]: { language: nextLang, sourceCode: template },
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

                    {!isEvaluated && (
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
                    )}
                  </div>

                  {!isEvaluated && (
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
                  )}
                </div>

                <textarea
                  readOnly={isEvaluated}
                  rows={14}
                  spellCheck={false}
                  value={currentCoding.sourceCode}
                  onChange={(e) =>
                    setCodingAnswers((prev) => ({
                      ...prev,
                      [activeQuestion.id]: { ...currentCoding, sourceCode: e.target.value },
                    }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Tab' && !isEvaluated) {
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

                {!isEvaluated && (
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
                )}
              </div>

              {(compilerOutput || activeQuestion.submission?.compilerOutput) && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3 text-xs">
                  {(() => {
                    const out = compilerOutput || activeQuestion.submission?.compilerOutput;
                    if (out.results) {
                      return (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900">
                              Test Case Results: {out.passedCount}/{out.totalCount} Passed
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
                                  r.passed ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50'
                                }`}
                              >
                                <div className="flex items-center justify-between font-semibold">
                                  <span>
                                    Case #{r.index} {r.isHidden ? '(Hidden)' : ''}
                                  </span>
                                  <span>{r.passed ? 'PASSED' : 'FAILED'} ({r.executionTimeMs}ms)</span>
                                </div>
                                {!r.isHidden && (
                                  <>
                                    <p className="font-mono text-[11px]">Expected: {r.expectedOutput}</p>
                                    <p className="font-mono text-[11px]">Actual: {r.actualOutput}</p>
                                  </>
                                )}
                                {r.stderr && <p className="font-mono text-[11px] text-rose-700">{r.stderr}</p>}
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
                          <pre className="rounded-lg bg-rose-950 text-rose-200 p-3 overflow-x-auto">{out.compileError}</pre>
                        )}
                        {out.stdout && (
                          <pre className="rounded-lg bg-slate-900 text-emerald-300 p-3 overflow-x-auto">{out.stdout}</pre>
                        )}
                        {out.stderr && (
                          <pre className="rounded-lg bg-rose-950 text-rose-200 p-3 overflow-x-auto">{out.stderr}</pre>
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}

              {isEvaluated && activeQuestion.submission?.aiCodeReview && (
                <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3.5 text-xs text-indigo-900">
                  <strong>AI Code Review:</strong> {activeQuestion.submission.aiCodeReview}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
