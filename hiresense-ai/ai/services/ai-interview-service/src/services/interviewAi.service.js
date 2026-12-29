import {
  ApiError,
  DOMAIN_EVENTS,
  createRedisClient,
  publishDomainEvent,
  parsePagination,
} from '@hiresense/backend-shared';
import { createGrokClient, generateStructuredJson } from '@hiresense/ai-shared';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import {
  generatedQuestionsOutputSchema,
  rubricEvaluationOutputSchema,
  reportSynthesisOutputSchema,
} from '../validators/interviewAi.validator.js';
import {
  buildQuestionGenPrompts,
  buildAnswerEvalPrompts,
  buildReportSynthesisPrompts,
} from '../prompts/interviewPrompts.js';

const grokClient = createGrokClient({
  apiKey: env.GROK_API_KEY,
  baseURL: env.GROK_BASE_URL,
  timeout: env.AI_REQUEST_TIMEOUT_MS,
});

let redisPub;
function getRedisPub() {
  if (!redisPub && env.NODE_ENV !== 'test') {
    redisPub = createRedisClient(env.REDIS_URL, { lazyConnect: true });
  }
  return redisPub;
}

async function fetchInternal(url, companyId, correlationId) {
  const res = await fetch(url, {
    headers: {
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      'x-company-id': companyId,
      'x-correlation-id': correlationId || '',
    },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data;
}

export async function generateInterviewQuestions(companyId, input, correlationId) {
  const job = await fetchInternal(
    `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${input.jobId}`,
    companyId,
    correlationId
  );
  if (!job) throw new ApiError(404, 'Job not found', 'JOB_NOT_FOUND');

  const candidateAnalysis = await fetchInternal(
    `${env.AI_RESUME_SERVICE_URL}/api/v1/ai/resumes/candidates/${input.candidateId}/analysis`,
    companyId,
    correlationId
  );

  const prompts = buildQuestionGenPrompts({
    job,
    candidateAnalysis,
    interviewType: input.interviewType,
    questionCount: input.questionCount,
  });

  const result = await generateStructuredJson({
    client: grokClient,
    model: env.GROK_CHAT_MODEL,
    ...prompts,
    schema: generatedQuestionsOutputSchema,
    temperature: 0.35,
  });

  return {
    jobTitle: job.title,
    questions: result.data.questions,
    modelUsed: result.model,
  };
}

export async function createInterview(companyId, userId, input) {
  if (!companyId) throw new ApiError(400, 'Company context required', 'NO_COMPANY');

  return prisma.interview.create({
    data: {
      companyId,
      jobId: input.jobId,
      candidateId: input.candidateId,
      applicationId: input.applicationId || null,
      interviewerUserId: userId,
      title: input.title,
      interviewType: input.interviewType,
      scheduledAt: input.scheduledAt ? new Date(input.scheduledAt) : new Date(),
      status: 'SCHEDULED',
      questions: {
        create: input.questions.map((q, idx) => ({
          orderIndex: idx + 1,
          category: q.category,
          difficulty: q.difficulty,
          questionText: q.questionText,
          expectedKeyPoints: q.expectedKeyPoints,
          rationale: q.rationale || null,
        })),
      },
    },
    include: { questions: { orderBy: { orderIndex: 'asc' } } },
  });
}

export async function listInterviews(companyId, query = {}) {
  const { page, limit, skip } = parsePagination(query);
  const where = {
    companyId,
    ...(query.jobId ? { jobId: query.jobId } : {}),
    ...(query.candidateId ? { candidateId: query.candidateId } : {}),
    ...(query.status ? { status: query.status } : {}),
  };

  const [items, total] = await Promise.all([
    prisma.interview.findMany({
      where,
      include: {
        _count: { select: { questions: true, answers: true } },
        report: true,
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.interview.count({ where }),
  ]);

  return { items, meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
}

export async function getInterviewDetail(companyId, interviewId) {
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, companyId },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
        include: {
          answer: {
            include: { evaluation: true },
          },
        },
      },
      report: true,
    },
  });
  if (!interview) throw new ApiError(404, 'Interview not found', 'INTERVIEW_NOT_FOUND');
  return interview;
}

export async function submitAnswers(companyId, interviewId, userId, answers) {
  const interview = await getInterviewDetail(companyId, interviewId);

  const validQuestionIds = new Set(interview.questions.map((q) => q.id));
  for (const ans of answers) {
    if (!validQuestionIds.has(ans.questionId)) {
      throw new ApiError(400, `Question ${ans.questionId} does not belong to this interview`, 'INVALID_QUESTION');
    }
  }

  const saved = await prisma.$transaction(async (tx) => {
    const records = [];
    for (const ans of answers) {
      const record = await tx.interviewAnswer.upsert({
        where: { questionId: ans.questionId },
        update: {
          answerText: ans.answerText,
          recordingNotes: ans.recordingNotes || null,
          submittedByUserId: userId,
          submittedAt: new Date(),
        },
        create: {
          interviewId,
          questionId: ans.questionId,
          answerText: ans.answerText,
          recordingNotes: ans.recordingNotes || null,
          submittedByUserId: userId,
        },
      });
      records.push(record);
    }

    await tx.interview.update({
      where: { id: interviewId },
      data: { status: 'COMPLETED', completedAt: new Date() },
    });

    return records;
  });

  return saved;
}

export async function evaluateInterview(companyId, interviewId, correlationId) {
  const interview = await getInterviewDetail(companyId, interviewId);
  const answeredQuestions = interview.questions.filter((q) => q.answer);
  if (answeredQuestions.length === 0) {
    throw new ApiError(400, 'Submit candidate answers before running AI evaluation', 'NO_ANSWERS');
  }

  const job = await fetchInternal(
    `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${interview.jobId}`,
    companyId,
    correlationId
  );

  const evaluations = [];
  for (const q of answeredQuestions) {
    const prompts = buildAnswerEvalPrompts({
      question: q,
      answerText: q.answer.answerText,
      job,
    });

    const evalRes = await generateStructuredJson({
      client: grokClient,
      model: env.GROK_REASONING_MODEL,
      ...prompts,
      schema: rubricEvaluationOutputSchema,
    });

    const savedEval = await prisma.interviewEvaluation.upsert({
      where: { answerId: q.answer.id },
      update: {
        ...evalRes.data,
        modelUsed: evalRes.model,
      },
      create: {
        interviewId,
        answerId: q.answer.id,
        ...evalRes.data,
        modelUsed: evalRes.model,
      },
    });
    evaluations.push(savedEval);
  }

  const averageScore = Number(
    (evaluations.reduce((sum, e) => sum + e.overallScore, 0) / evaluations.length).toFixed(2)
  );

  const synthPrompts = buildReportSynthesisPrompts({ interview, evaluations });
  const synthRes = await generateStructuredJson({
    client: grokClient,
    model: env.GROK_CHAT_MODEL,
    ...synthPrompts,
    schema: reportSynthesisOutputSchema,
  });

  const report = await prisma.interviewReport.upsert({
    where: { interviewId },
    update: {
      averageScore,
      executiveSummary: synthRes.data.executiveSummary,
      strengthsSummary: synthRes.data.strengthsSummary,
      areasOfConcern: synthRes.data.areasOfConcern,
      recommendationNote: synthRes.data.recommendationNote,
      generatedAt: new Date(),
    },
    create: {
      companyId,
      interviewId,
      averageScore,
      executiveSummary: synthRes.data.executiveSummary,
      strengthsSummary: synthRes.data.strengthsSummary,
      areasOfConcern: synthRes.data.areasOfConcern,
      recommendationNote: synthRes.data.recommendationNote,
    },
  });

  await prisma.interview.update({
    where: { id: interviewId },
    data: { status: 'EVALUATED' },
  });

  const pub = getRedisPub();
  if (pub) {
    await publishDomainEvent(
      pub,
      DOMAIN_EVENTS.INTERVIEW_EVALUATED,
      {
        companyId,
        interviewId,
        candidateId: interview.candidateId,
        jobId: interview.jobId,
        averageScore,
      },
      correlationId
    ).catch(() => {});
  }

  return { averageScore, evaluations, report };
}

export async function getInterviewReport(companyId, interviewId) {
  const interview = await getInterviewDetail(companyId, interviewId);
  if (!interview.report) {
    throw new ApiError(404, 'Interview report not yet generated', 'REPORT_NOT_FOUND');
  }
  return interview;
}

export async function formatReportMarkdown(companyId, interviewId) {
  const interview = await getInterviewReport(companyId, interviewId);
  const r = interview.report;
  const lines = [
    `# HireSense AI — Interview Evaluation Report`,
    ``,
    `- **Title:** ${interview.title}`,
    `- **Type:** ${interview.interviewType}`,
    `- **Average Score:** ${r.averageScore} / 10`,
    `- **Generated At:** ${new Date(r.generatedAt).toISOString()}`,
    ``,
    `> **Advisory Notice:** AI scores and feedback assist recruiters and hiring teams. Final hiring decisions must be made by human reviewers.`,
    ``,
    `## Executive Summary`,
    r.executiveSummary,
    ``,
    `## Key Strengths`,
    ...(Array.isArray(r.strengthsSummary) ? r.strengthsSummary.map((s) => `- ${s}`) : []),
    ``,
    `## Areas of Concern`,
    ...(Array.isArray(r.areasOfConcern) ? r.areasOfConcern.map((s) => `- ${s}`) : []),
    ``,
    `## Recommendation Note`,
    r.recommendationNote,
    ``,
    `## Question-by-Question Breakdown`,
    ...interview.questions.flatMap((q) => {
      const ev = q.answer?.evaluation;
      return [
        `### Q${q.orderIndex} (${q.category} | ${q.difficulty}): ${q.questionText}`,
        `**Candidate Answer:** ${q.answer?.answerText || '_Not answered_'}`,
        ev
          ? `**Score:** ${ev.overallScore}/10 (Technical: ${ev.technicalCorrectness}, Problem-Solving: ${ev.problemSolving}, Communication: ${ev.communication}, Relevance: ${ev.relevance}, Depth: ${ev.depthOfKnowledge})\n**Feedback:** ${ev.explanation}`
          : '',
        ``,
      ];
    }),
  ];
  return lines.join('\n');
}

export async function getInternalStats(companyId) {
  const [totalInterviews, scheduledCount, evaluatedCount, avgAgg] = await Promise.all([
    prisma.interview.count({ where: { companyId } }),
    prisma.interview.count({ where: { companyId, status: { in: ['SCHEDULED', 'IN_PROGRESS'] } } }),
    prisma.interview.count({ where: { companyId, status: 'EVALUATED' } }),
    prisma.interviewReport.aggregate({
      where: { companyId },
      _avg: { averageScore: true },
    }),
  ]);
  return {
    totalInterviews,
    scheduledCount,
    evaluatedCount,
    averageScore: Number((avgAgg._avg.averageScore || 0).toFixed(2)),
  };
}
