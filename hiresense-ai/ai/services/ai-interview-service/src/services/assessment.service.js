import { ApiError, parsePagination } from '@hiresense/backend-shared';
import { createGrokClient, generateStructuredJson, stripMarkdownSymbols } from '@hiresense/ai-shared';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import {
  generatedAssessmentOutputSchema,
  assessmentEvalOutputSchema,
} from '../validators/assessment.validator.js';
import {
  buildAssessmentGenPrompts,
  buildAssessmentEvalPrompts,
} from '../prompts/assessmentPrompts.js';
import {
  SUPPORTED_LANGUAGES,
  buildStarterCodeMap,
  executeCode,
  runTestCases,
} from './compiler.service.js';

const grokClient = createGrokClient({
  apiKey: env.GROK_API_KEY,
  baseURL: env.GROK_BASE_URL,
  timeout: env.AI_REQUEST_TIMEOUT_MS,
});

async function fetchInternal(url, companyId, correlationId, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: {
      'content-type': 'application/json',
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      ...(companyId ? { 'x-company-id': companyId } : {}),
      'x-correlation-id': correlationId || '',
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data;
}

export function listSupportedLanguages() {
  return SUPPORTED_LANGUAGES;
}

export async function runCompiler(input) {
  if (input.testCases && input.testCases.length > 0) {
    return runTestCases({
      language: input.language,
      sourceCode: input.sourceCode,
      testCases: input.testCases,
    });
  }
  return executeCode({
    language: input.language,
    sourceCode: input.sourceCode,
    stdin: input.stdin || '',
  });
}

export async function generateAssessmentQuestions(companyId, input, correlationId) {
  const job = await fetchInternal(
    `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${input.jobId}`,
    companyId,
    correlationId
  );
  if (!job) throw new ApiError(404, 'Job not found', 'JOB_NOT_FOUND');

  let candidateAnalysis = null;
  let ragChunks = [];
  if (input.candidateId) {
    const ragQuery = `${job.title} ${job.department || ''} ${(job.skills || [])
      .map((s) => s.skillName || s)
      .join(', ')} ${String(job.description || '').slice(0, 800)}`.trim();

    const [ragContextRes, directAnalysis] = await Promise.all([
      fetchInternal(
        `${env.AI_RESUME_SERVICE_URL}/api/v1/ai/resumes/internal/candidates/${input.candidateId}/rag-context`,
        companyId,
        correlationId,
        'POST',
        { query: ragQuery, topK: 6 }
      ),
      fetchInternal(
        `${env.AI_RESUME_SERVICE_URL}/api/v1/ai/resumes/candidates/${input.candidateId}/analysis`,
        companyId,
        correlationId
      ),
    ]);
    candidateAnalysis = ragContextRes?.analysis || directAnalysis;
    ragChunks = Array.isArray(ragContextRes?.retrievedChunks)
      ? ragContextRes.retrievedChunks
      : [];
  }

  const prompts = buildAssessmentGenPrompts({
    job,
    candidateAnalysis,
    ragChunks,
    mcqCount: input.mcqCount,
    codingCount: input.codingCount,
    difficulty: input.difficulty,
    allowedLanguages: input.allowedLanguages,
  });

  const result = await generateStructuredJson({
    client: grokClient,
    model: env.GROK_CHAT_MODEL,
    ...prompts,
    schema: generatedAssessmentOutputSchema,
    temperature: 0.35,
  });

  const normalizedQuestions = (result.data.questions || []).map((q) => {
    const cleaned = {
      ...q,
      topic: stripMarkdownSymbols(q.topic || ''),
      questionText: stripMarkdownSymbols(q.questionText),
      explanation: stripMarkdownSymbols(q.explanation || ''),
    };
    if (cleaned.questionType === 'CODING') {
      return {
        ...cleaned,
        constraints: cleaned.constraints ? stripMarkdownSymbols(cleaned.constraints) : null,
        starterCode: buildStarterCodeMap(q.starterCode || {}),
        testCases:
          q.testCases && q.testCases.length > 0
            ? q.testCases
            : [
                { input: 'hello', expectedOutput: 'hello', isHidden: false },
                { input: 'world', expectedOutput: 'world', isHidden: true },
              ],
      };
    }
    return {
      ...cleaned,
      options:
        q.options && q.options.length >= 2
          ? q.options.map((opt) => stripMarkdownSymbols(opt))
          : ['Option A', 'Option B', 'Option C', 'Option D'],
      correctOptionIndex: typeof q.correctOptionIndex === 'number' ? q.correctOptionIndex : 0,
    };
  });

  return {
    jobTitle: job.title,
    questions: normalizedQuestions,
    modelUsed: result.model,
  };
}

export async function createAssessment(companyId, userId, input, correlationId) {
  if (!companyId) throw new ApiError(400, 'Company context required', 'NO_COMPANY');

  const candidate = await fetchInternal(
    `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/${input.candidateId}`,
    companyId,
    correlationId
  );
  if (!candidate) {
    throw new ApiError(404, 'Candidate not found', 'CANDIDATE_NOT_FOUND');
  }

  return prisma.assessment.create({
    data: {
      companyId,
      jobId: input.jobId,
      candidateId: input.candidateId,
      candidateUserId: candidate.userId || null,
      candidateEmail: candidate.email ? candidate.email.toLowerCase() : null,
      applicationId: input.applicationId || null,
      createdByUserId: userId,
      title: input.title,
      description: input.description || null,
      difficulty: input.difficulty,
      durationMinutes: input.durationMinutes,
      allowedLanguages: input.allowedLanguages,
      status: 'ASSIGNED',
      questions: {
        create: input.questions.map((q, idx) => ({
          orderIndex: idx + 1,
          questionType: q.questionType,
          difficulty: q.difficulty,
          topic: q.topic || 'General',
          points: q.points || (q.questionType === 'CODING' ? 25 : 10),
          questionText: q.questionText,
          options: q.questionType === 'MCQ' ? q.options || [] : null,
          correctOptionIndex: q.questionType === 'MCQ' ? q.correctOptionIndex ?? 0 : null,
          explanation: q.explanation || null,
          constraints: q.constraints || null,
          starterCode: q.questionType === 'CODING' ? buildStarterCodeMap(q.starterCode || {}) : null,
          testCases: q.questionType === 'CODING' ? q.testCases || [] : null,
        })),
      },
    },
    include: {
      questions: { orderBy: { orderIndex: 'asc' } },
    },
  });
}

export async function listAssessments(companyId, query = {}, correlationId) {
  const { page, limit, skip } = parsePagination(query);
  const where = {
    companyId,
    ...(query.jobId ? { jobId: query.jobId } : {}),
    ...(query.candidateId ? { candidateId: query.candidateId } : {}),
    ...(query.status ? { status: query.status } : {}),
  };

  const [items, total] = await Promise.all([
    prisma.assessment.findMany({
      where,
      include: {
        _count: { select: { questions: true, submissions: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.assessment.count({ where }),
  ]);

  const jobIds = [...new Set(items.map((a) => a.jobId))];
  let jobsMap = new Map();
  if (jobIds.length > 0) {
    const jobs = await fetchInternal(
      `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/batch`,
      companyId,
      correlationId,
      'POST',
      { jobIds }
    );
    if (Array.isArray(jobs)) {
      jobsMap = new Map(jobs.map((j) => [j.id, j]));
    }
  }

  return {
    items: items.map((a) => ({ ...a, job: jobsMap.get(a.jobId) || null })),
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  };
}

export async function getAssessmentDetail(companyId, assessmentId, correlationId) {
  const assessment = await prisma.assessment.findFirst({
    where: { id: assessmentId, companyId },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
        include: { submission: true },
      },
    },
  });
  if (!assessment) throw new ApiError(404, 'Assessment not found', 'ASSESSMENT_NOT_FOUND');

  const job = await fetchInternal(
    `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${assessment.jobId}`,
    companyId,
    correlationId
  );

  return { ...assessment, job };
}

function buildPortalOwnerWhere(userId, email) {
  const conditions = [];
  if (userId) conditions.push({ candidateUserId: userId });
  if (email) conditions.push({ candidateEmail: email.toLowerCase() });
  if (conditions.length === 0) throw new ApiError(401, 'Authentication required', 'UNAUTHORIZED');
  return { OR: conditions };
}

export async function listPortalAssessments(userId, email, correlationId) {
  const assessments = await prisma.assessment.findMany({
    where: buildPortalOwnerWhere(userId, email),
    include: {
      questions: {
        select: { id: true, questionType: true, points: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const jobIds = [...new Set(assessments.map((a) => a.jobId))];
  let jobsMap = new Map();
  if (jobIds.length > 0) {
    const jobs = await fetchInternal(
      `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/batch`,
      null,
      correlationId,
      'POST',
      { jobIds }
    );
    if (Array.isArray(jobs)) {
      jobsMap = new Map(jobs.map((j) => [j.id, j]));
    }
  }

  return assessments.map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    difficulty: a.difficulty,
    durationMinutes: a.durationMinutes,
    allowedLanguages: a.allowedLanguages,
    status: a.status,
    startedAt: a.startedAt,
    submittedAt: a.submittedAt,
    createdAt: a.createdAt,
    mcqCount: a.questions.filter((q) => q.questionType === 'MCQ').length,
    codingCount: a.questions.filter((q) => q.questionType === 'CODING').length,
    job: jobsMap.get(a.jobId) || null,
  }));
}

export async function getPortalAssessmentDetail(userId, email, assessmentId, correlationId) {
  const assessment = await prisma.assessment.findFirst({
    where: {
      id: assessmentId,
      ...buildPortalOwnerWhere(userId, email),
    },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
        include: { submission: true },
      },
    },
  });
  if (!assessment) throw new ApiError(404, 'Assessment not found', 'ASSESSMENT_NOT_FOUND');

  const sanitizedQuestions = assessment.questions.map((q) => ({
    id: q.id,
    assessmentId: q.assessmentId,
    orderIndex: q.orderIndex,
    questionType: q.questionType,
    difficulty: q.difficulty,
    topic: q.topic,
    points: q.points,
    questionText: q.questionText,
    options: q.options,
    constraints: q.constraints,
    starterCode: q.starterCode,
    testCases: Array.isArray(q.testCases)
      ? q.testCases.filter((tc) => !tc.isHidden)
      : q.testCases,
    submission: q.submission
      ? {
          id: q.submission.id,
          language: q.submission.language,
          sourceCode: q.submission.sourceCode,
          selectedOptionIndex: q.submission.selectedOptionIndex,
          submittedAt: q.submission.submittedAt,
        }
      : null,
  }));

  const job = await fetchInternal(
    `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${assessment.jobId}`,
    null,
    correlationId
  );

  return {
    id: assessment.id,
    title: assessment.title,
    description: assessment.description,
    difficulty: assessment.difficulty,
    durationMinutes: assessment.durationMinutes,
    allowedLanguages: assessment.allowedLanguages,
    status: assessment.status,
    startedAt: assessment.startedAt,
    submittedAt: assessment.submittedAt,
    createdAt: assessment.createdAt,
    questions: sanitizedQuestions,
    job,
  };
}

export async function startPortalAssessment(userId, email, assessmentId) {
  const assessment = await prisma.assessment.findFirst({
    where: {
      id: assessmentId,
      ...buildPortalOwnerWhere(userId, email),
    },
  });
  if (!assessment) throw new ApiError(404, 'Assessment not found', 'ASSESSMENT_NOT_FOUND');

  const updated =
    assessment.status === 'ASSIGNED'
      ? await prisma.assessment.update({
          where: { id: assessmentId },
          data: {
            status: 'IN_PROGRESS',
            startedAt: assessment.startedAt || new Date(),
            ...(userId && !assessment.candidateUserId ? { candidateUserId: userId } : {}),
          },
        })
      : assessment;

  return {
    id: updated.id,
    title: updated.title,
    description: updated.description,
    difficulty: updated.difficulty,
    durationMinutes: updated.durationMinutes,
    allowedLanguages: updated.allowedLanguages,
    status: updated.status,
    startedAt: updated.startedAt,
    submittedAt: updated.submittedAt,
    createdAt: updated.createdAt,
  };
}

export async function submitPortalAssessment(userId, email, assessmentId, input) {
  const assessment = await prisma.assessment.findFirst({
    where: {
      id: assessmentId,
      ...buildPortalOwnerWhere(userId, email),
    },
    include: {
      questions: { orderBy: { orderIndex: 'asc' } },
    },
  });
  if (!assessment) throw new ApiError(404, 'Assessment not found', 'ASSESSMENT_NOT_FOUND');
  if (assessment.status === 'EVALUATED') {
    throw new ApiError(400, 'This assessment has already been submitted and evaluated', 'ALREADY_SUBMITTED');
  }

  const mcqMap = new Map(input.mcqAnswers.map((a) => [a.questionId, a.selectedOptionIndex]));
  const codingMap = new Map(input.codingAnswers.map((a) => [a.questionId, a]));

  let mcqEarned = 0;
  let mcqPossible = 0;
  let codingEarned = 0;
  let codingPossible = 0;

  const submissionPayloads = [];
  const codingForAiReview = [];

  for (const q of assessment.questions) {
    if (q.questionType === 'MCQ') {
      mcqPossible += q.points;
      const selected = mcqMap.has(q.id) ? mcqMap.get(q.id) : null;
      const isCorrect = selected !== null && selected === q.correctOptionIndex;
      const scoreEarned = isCorrect ? q.points : 0;
      mcqEarned += scoreEarned;

      submissionPayloads.push({
        questionId: q.id,
        selectedOptionIndex: selected,
        isCorrect,
        scoreEarned,
      });
    } else if (q.questionType === 'CODING') {
      codingPossible += q.points;
      const codingAns = codingMap.get(q.id);
      const allTests = Array.isArray(q.testCases) ? q.testCases : [];
      let passedTestCases = 0;
      let totalTestCases = allTests.length;
      let compilerOutput = null;

      if (codingAns && codingAns.sourceCode?.trim()) {
        compilerOutput = await runTestCases({
          language: codingAns.language,
          sourceCode: codingAns.sourceCode,
          testCases: allTests,
        });
        passedTestCases = compilerOutput.passedCount;
        totalTestCases = compilerOutput.totalCount;
      }

      const ratio = totalTestCases > 0 ? passedTestCases / totalTestCases : 0;
      const scoreEarned = Number((q.points * ratio).toFixed(2));
      codingEarned += scoreEarned;

      submissionPayloads.push({
        questionId: q.id,
        language: codingAns?.language || null,
        sourceCode: codingAns?.sourceCode || '',
        compilerOutput,
        passedTestCases,
        totalTestCases,
        scoreEarned,
      });

      codingForAiReview.push({
        questionId: q.id,
        questionText: q.questionText,
        language: codingAns?.language || 'none',
        passedTestCases,
        totalTestCases,
        sourceCode: codingAns?.sourceCode || '',
      });
    }
  }

  const mcqScore = mcqPossible > 0 ? Number(((mcqEarned / mcqPossible) * 100).toFixed(1)) : null;
  const codingScore = codingPossible > 0 ? Number(((codingEarned / codingPossible) * 100).toFixed(1)) : null;
  const totalPossible = mcqPossible + codingPossible;
  const totalScore = totalPossible > 0 ? Number((((mcqEarned + codingEarned) / totalPossible) * 100).toFixed(1)) : 0;

  let aiFeedback = `Assessment scored ${totalScore}% overall.`;
  const reviewByQid = new Map();

  try {
    const evalPrompts = buildAssessmentEvalPrompts({
      assessment: { ...assessment, mcqScore, codingScore, totalScore },
      codingSubmissions: codingForAiReview,
    });
    const evalRes = await generateStructuredJson({
      client: grokClient,
      model: env.GROK_CHAT_MODEL,
      ...evalPrompts,
      schema: assessmentEvalOutputSchema,
    });
    aiFeedback = stripMarkdownSymbols(evalRes.data.overallFeedback);
    for (const r of evalRes.data.codingReviews || []) {
      reviewByQid.set(r.questionId, stripMarkdownSymbols(r.review));
    }
  } catch {
    // Keep deterministic score and fallback feedback if AI review call fails
  }

  await prisma.$transaction(async (tx) => {
    for (const sub of submissionPayloads) {
      await tx.assessmentSubmission.upsert({
        where: { questionId: sub.questionId },
        update: {
          ...sub,
          aiCodeReview: reviewByQid.get(sub.questionId) || null,
          submittedAt: new Date(),
        },
        create: {
          assessmentId,
          ...sub,
          aiCodeReview: reviewByQid.get(sub.questionId) || null,
        },
      });
    }

    await tx.assessment.update({
      where: { id: assessmentId },
      data: {
        status: 'EVALUATED',
        mcqScore,
        codingScore,
        totalScore,
        aiFeedback,
        submittedAt: new Date(),
        evaluatedAt: new Date(),
      },
    });
  });

  return getPortalAssessmentDetail(userId, email, assessmentId);
}
