import fs from 'node:fs';
import PDFDocument from 'pdfkit';
import {
  ApiError,
  DOMAIN_EVENTS,
  createRedisClient,
  publishDomainEvent,
  parsePagination,
} from '@hiresense/backend-shared';
import { createGrokClient, generateStructuredJson, stripMarkdownSymbols } from '@hiresense/ai-shared';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { uploadInterviewVideoRecording } from './cloudinaryStorage.service.js';
import {
  generatedQuestionsOutputSchema,
  botTurnOutputSchema,
  rubricEvaluationOutputSchema,
  reportSynthesisOutputSchema,
} from '../validators/interviewAi.validator.js';
import {
  buildQuestionGenPrompts,
  buildBotTurnPrompts,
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

async function fetchInternal(url, companyId, correlationId, method = 'GET', body = null) {
  const res = await fetch(url, {
    method,
    headers: {
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      ...(companyId ? { 'x-company-id': companyId } : {}),
      'x-correlation-id': correlationId || '',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data;
}

function buildPortalOwnerWhere(userId, email) {
  const conditions = [];
  if (userId) conditions.push({ candidateUserId: userId });
  if (email) conditions.push({ candidateEmail: email.toLowerCase() });
  if (conditions.length === 0) {
    throw new ApiError(403, 'Candidate identity required', 'FORBIDDEN');
  }
  return { OR: conditions };
}

function buildInitialTranscript(candidateName, jobTitle, questions) {
  const firstQ = questions[0];
  const now = new Date().toISOString();
  const messages = [
    {
      id: `bot-greeting-${Date.now()}`,
      sender: 'BOT',
      speaker: 'Aria (HireSense AI)',
      text: `Hello ${candidateName || 'there'}! Welcome to your AI Interview for the ${jobTitle || 'open'} role. I'll ask you tailored technical, real-life scenario, and behavioral questions based on your profile and the job description. You can respond using your voice microphone or by typing.`,
      timestamp: now,
    },
  ];
  if (firstQ) {
    messages.push({
      id: `bot-q-${firstQ.id}`,
      sender: 'BOT',
      speaker: 'Aria (HireSense AI)',
      questionId: firstQ.id,
      orderIndex: firstQ.orderIndex,
      category: firstQ.category,
      difficulty: firstQ.difficulty,
      text: `Question 1 (${firstQ.category}): ${firstQ.questionText}`,
      timestamp: now,
    });
  }
  return messages;
}

function sanitizeQuestionForCandidate(q, hideRubric) {
  if (!hideRubric) return q;
  return {
    id: q.id,
    interviewId: q.interviewId,
    orderIndex: q.orderIndex,
    category: q.category,
    difficulty: q.difficulty,
    questionText: q.questionText,
    followUpQuestion: q.followUpQuestion,
    followUpAnswer: q.followUpAnswer,
    answer: q.answer ? { id: q.answer.id, answerText: q.answer.answerText, submittedAt: q.answer.submittedAt } : null,
  };
}

export async function generateInterviewQuestions(companyId, input, correlationId) {
  const job = await fetchInternal(
    `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${input.jobId}`,
    companyId,
    correlationId
  );
  if (!job) throw new ApiError(404, 'Job not found', 'JOB_NOT_FOUND');

  const ragQuery = `${job.title} ${job.department || ''} ${(job.skills || [])
    .map((s) => s.skillName || s)
    .join(', ')} ${String(job.description || '').slice(0, 800)}`.trim();

  const [ragContextRes, candidateAnalysis, candidate] = await Promise.all([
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
    fetchInternal(
      `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/${input.candidateId}`,
      companyId,
      correlationId
    ),
  ]);

  const effectiveAnalysis =
    ragContextRes?.analysis ||
    candidateAnalysis ||
    (candidate
      ? {
          aiSummary: `${candidate.fullName} — ${candidate.currentTitle || 'Candidate'}${candidate.yearsExperience ? ` (${candidate.yearsExperience} yrs)` : ''}`,
          skills: candidate.skills || [],
          structuredProfile: candidate.parsedProfile || {},
        }
      : null);

  const ragChunks = Array.isArray(ragContextRes?.retrievedChunks)
    ? ragContextRes.retrievedChunks
    : [];

  const prompts = buildQuestionGenPrompts({
    job,
    candidateAnalysis: effectiveAnalysis,
    ragChunks,
    interviewType: input.interviewType,
    questionCount: input.questionCount,
  });

  const result = await generateStructuredJson({
    client: grokClient,
    model: env.GROK_CHAT_MODEL,
    ...prompts,
    schema: generatedQuestionsOutputSchema,
    temperature: 0.4,
  });

  const cleanedQuestions = (result.data.questions || []).map((q) => ({
    ...q,
    questionText: stripMarkdownSymbols(q.questionText),
    expectedKeyPoints: (q.expectedKeyPoints || []).map((kp) => stripMarkdownSymbols(kp)),
    rationale: q.rationale ? stripMarkdownSymbols(q.rationale) : '',
  }));

  return {
    jobTitle: job.title,
    candidateName: candidate?.fullName || null,
    ragChunksUsed: ragChunks.length,
    questions: cleanedQuestions,
    modelUsed: result.model,
  };
}

export async function createInterview(companyId, userId, input, correlationId) {
  if (!companyId) throw new ApiError(400, 'Company context required', 'NO_COMPANY');

  const [candidate, job] = await Promise.all([
    fetchInternal(
      `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/${input.candidateId}`,
      companyId,
      correlationId
    ),
    fetchInternal(
      `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${input.jobId}`,
      companyId,
      correlationId
    ),
  ]);
  if (!candidate) throw new ApiError(404, 'Candidate not found', 'CANDIDATE_NOT_FOUND');

  const created = await prisma.interview.create({
    data: {
      companyId,
      jobId: input.jobId,
      candidateId: input.candidateId,
      candidateUserId: candidate.userId || null,
      candidateEmail: candidate.email ? candidate.email.toLowerCase() : null,
      applicationId: input.applicationId || null,
      interviewerUserId: userId,
      title: input.title,
      mode: input.mode || 'AI_BOT',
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

  const transcript =
    created.mode === 'AI_BOT'
      ? buildInitialTranscript(candidate.fullName, job?.title || created.title, created.questions)
      : [];

  return prisma.interview.update({
    where: { id: created.id },
    data: { conversationTranscript: transcript },
    include: { questions: { orderBy: { orderIndex: 'asc' } } },
  });
}

export async function listInterviews(companyId, query = {}, correlationId) {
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

  const jobIds = [...new Set(items.map((i) => i.jobId))];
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
    items: items.map((i) => ({ ...i, job: jobsMap.get(i.jobId) || null })),
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  };
}

export async function getInterviewDetail(companyId, interviewId, correlationId) {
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

  const [job, candidate] = await Promise.all([
    fetchInternal(`${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${interview.jobId}`, companyId, correlationId),
    fetchInternal(
      `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/${interview.candidateId}`,
      companyId,
      correlationId
    ),
  ]);

  return { ...interview, job, candidate };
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

    const cleanEval = {
      ...evalRes.data,
      explanation: stripMarkdownSymbols(evalRes.data.explanation),
      strengths: (evalRes.data.strengths || []).map((s) => stripMarkdownSymbols(s)),
      weaknesses: (evalRes.data.weaknesses || []).map((s) => stripMarkdownSymbols(s)),
      suggestedImprovements: (evalRes.data.suggestedImprovements || []).map((s) =>
        stripMarkdownSymbols(s)
      ),
    };

    const savedEval = await prisma.interviewEvaluation.upsert({
      where: { answerId: q.answer.id },
      update: {
        ...cleanEval,
        modelUsed: evalRes.model,
      },
      create: {
        interviewId,
        answerId: q.answer.id,
        ...cleanEval,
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

  const cleanReport = {
    executiveSummary: stripMarkdownSymbols(synthRes.data.executiveSummary),
    strengthsSummary: (synthRes.data.strengthsSummary || []).map((s) => stripMarkdownSymbols(s)),
    areasOfConcern: (synthRes.data.areasOfConcern || []).map((s) => stripMarkdownSymbols(s)),
    recommendationNote: stripMarkdownSymbols(synthRes.data.recommendationNote),
  };

  const report = await prisma.interviewReport.upsert({
    where: { interviewId },
    update: {
      averageScore,
      ...cleanReport,
      generatedAt: new Date(),
    },
    create: {
      companyId,
      interviewId,
      averageScore,
      ...cleanReport,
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

export async function generateReportPdfBuffer(companyId, interviewId) {
  const interview = await getInterviewReport(companyId, interviewId);
  const r = interview.report;
  const proc = interview.proctoringSummary || {};
  const procEvents = Array.isArray(interview.proctoringEvents) ? interview.proctoringEvents : [];

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 48, bufferPages: true });
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const drawSectionHeading = (title) => {
      doc.moveDown(0.7);
      doc.font('Helvetica-Bold').fontSize(12).fillColor('#1e1b4b').text(title);
      doc.moveTo(doc.x, doc.y + 2).lineTo(547, doc.y + 2).strokeColor('#e2e8f0').lineWidth(1).stroke();
      doc.moveDown(0.4);
      doc.font('Helvetica').fontSize(10).fillColor('#334155');
    };

    // Header Title Block
    doc.font('Helvetica-Bold').fontSize(18).fillColor('#312e81').text('HireSense AI — Interview Evaluation Report');
    doc.moveDown(0.3);
    doc.font('Helvetica').fontSize(10).fillColor('#475569');
    doc.text(`Interview Title: ${interview.title}`);
    if (interview.candidate?.fullName || interview.candidateEmail) {
      doc.text(
        `Candidate: ${interview.candidate?.fullName || 'Candidate'}${
          interview.candidateEmail ? ` (${interview.candidateEmail})` : ''
        }`
      );
    }
    if (interview.job?.title) {
      doc.text(`Target Role: ${interview.job.title}${interview.job.department ? ` · ${interview.job.department}` : ''}`);
    }
    doc.text(`Mode / Focus: ${interview.mode || 'AI_BOT'} · ${interview.interviewType} · Status: ${interview.status}`);
    doc.text(`Generated At: ${new Date(r.generatedAt).toLocaleString()}`);
    doc.moveDown(0.4);

    // Highlighted Overall Score Box
    const boxTop = doc.y;
    doc.roundedRect(48, boxTop, 499, 44, 6).fillAndStroke('#eef2ff', '#c7d2fe');
    doc
      .font('Helvetica-Bold')
      .fontSize(13)
      .fillColor('#312e81')
      .text(`Overall AI Evaluation Score: ${r.averageScore} / 10`, 62, boxTop + 9);
    doc
      .font('Helvetica')
      .fontSize(8.5)
      .fillColor('#4338ca')
      .text(
        'Advisory Notice: AI scores and feedback assist recruiters; final hiring decisions rest with humans.',
        62,
        boxTop + 27
      );
    doc.y = boxTop + 54;

    // Proctoring & Recording Summary
    drawSectionHeading('Proctoring & Recording Summary');
    const multiAlerts =
      proc.multipleFaceAlerts ?? procEvents.filter((e) => e.eventType === 'MULTIPLE_FACES').length;
    const offCenterAlerts =
      proc.offCenterAlerts ?? procEvents.filter((e) => e.eventType === 'OFF_CENTER').length;
    const noFaceAlerts = proc.noFaceAlerts ?? procEvents.filter((e) => e.eventType === 'NO_FACE').length;
    doc.text(
      `Tab Switches: ${interview.tabSwitchCount || 0} / ${interview.maxTabSwitches || 3}   |   Multi-Person Alerts: ${multiAlerts}   |   Off-Center Alerts: ${offCenterAlerts}   |   No-Face Alerts: ${noFaceAlerts}`
    );
    if (interview.abandonedReason) {
      doc.fillColor('#be123c').text(`Abandoned Reason: ${interview.abandonedReason}`);
      doc.fillColor('#334155');
    }
    if (interview.recordingUrl) {
      doc.text(`Video Recording (${interview.recordingProvider || 'CLOUDINARY'}): ${interview.recordingUrl}`);
    }

    // Executive Summary
    drawSectionHeading('Executive Summary');
    doc.text(r.executiveSummary || 'N/A', { align: 'left', lineGap: 2 });

    // Key Strengths
    if (Array.isArray(r.strengthsSummary) && r.strengthsSummary.length > 0) {
      drawSectionHeading('Key Strengths');
      r.strengthsSummary.forEach((s) => doc.text(`• ${s}`, { indent: 8, lineGap: 2 }));
    }

    // Areas of Concern
    if (Array.isArray(r.areasOfConcern) && r.areasOfConcern.length > 0) {
      drawSectionHeading('Areas of Concern');
      r.areasOfConcern.forEach((s) => doc.text(`• ${s}`, { indent: 8, lineGap: 2 }));
    }

    // Recommendation Note
    if (r.recommendationNote) {
      drawSectionHeading('Recommendation Note');
      doc.font('Helvetica-Oblique').text(r.recommendationNote, { lineGap: 2 });
      doc.font('Helvetica');
    }

    // Question-by-Question Breakdown
    drawSectionHeading('Question-by-Question Breakdown');
    interview.questions.forEach((q) => {
      if (doc.y > 700) doc.addPage();
      const ev = q.answer?.evaluation;
      doc
        .font('Helvetica-Bold')
        .fontSize(10.5)
        .fillColor('#0f172a')
        .text(`Q${q.orderIndex} [${q.category} · ${q.difficulty}]: ${q.questionText}`, { lineGap: 2 });
      doc.moveDown(0.2);
      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor('#334155')
        .text(`Candidate Answer: ${q.answer?.answerText || 'Not answered'}`, { lineGap: 2 });
      if (q.followUpQuestion) {
        doc
          .fillColor('#92400e')
          .text(`AI Adaptive Follow-up: ${q.followUpQuestion}`, { lineGap: 2 });
        doc.fillColor('#334155');
      }
      if (ev) {
        doc.moveDown(0.15);
        doc
          .font('Helvetica-Bold')
          .fontSize(9)
          .fillColor('#047857')
          .text(
            `Score: ${ev.overallScore}/10 (Technical: ${ev.technicalCorrectness}, Problem-Solving: ${ev.problemSolving}, Communication: ${ev.communication}, Relevance: ${ev.relevance}, Depth: ${ev.depthOfKnowledge})`
          );
        doc
          .font('Helvetica')
          .fontSize(9)
          .fillColor('#475569')
          .text(`Feedback: ${ev.explanation}`, { lineGap: 2 });
      }
      doc.moveDown(0.6);
    });

    doc.end();
  });
}

export async function getInternalStats(companyId) {
  const [
    totalInterviews,
    scheduledCount,
    evaluatedCount,
    avgAgg,
    interviewsByCreator,
    totalAssessments,
    assignedAssessments,
    evaluatedAssessments,
    assessmentAvgAgg,
    assessmentsByCreator,
    totalVideoRooms,
    liveVideoRooms,
    endedVideoRooms,
    totalRecordings,
    videoRoomsByCreator,
  ] = await Promise.all([
    prisma.interview.count({ where: { companyId } }),
    prisma.interview.count({ where: { companyId, status: { in: ['SCHEDULED', 'IN_PROGRESS'] } } }),
    prisma.interview.count({ where: { companyId, status: 'EVALUATED' } }),
    prisma.interviewReport.aggregate({
      where: { companyId },
      _avg: { averageScore: true },
    }),
    prisma.interview.groupBy({
      by: ['interviewerUserId'],
      where: { companyId },
      _count: { id: true },
    }),
    prisma.assessment.count({ where: { companyId } }),
    prisma.assessment.count({ where: { companyId, status: { in: ['ASSIGNED', 'IN_PROGRESS'] } } }),
    prisma.assessment.count({ where: { companyId, status: 'EVALUATED' } }),
    prisma.assessment.aggregate({
      where: { companyId, status: 'EVALUATED', totalScore: { not: null } },
      _avg: { totalScore: true },
    }),
    prisma.assessment.groupBy({
      by: ['createdByUserId'],
      where: { companyId },
      _count: { id: true },
    }),
    prisma.videoInterviewRoom.count({ where: { companyId } }),
    prisma.videoInterviewRoom.count({ where: { companyId, status: 'LIVE' } }),
    prisma.videoInterviewRoom.count({ where: { companyId, status: 'ENDED' } }),
    prisma.videoInterviewRecording.count({ where: { companyId } }),
    prisma.videoInterviewRoom.groupBy({
      by: ['createdByUserId'],
      where: { companyId },
      _count: { id: true },
    }),
  ]);

  return {
    totalInterviews,
    scheduledCount,
    evaluatedCount,
    averageScore: Number((avgAgg._avg.averageScore || 0).toFixed(2)),
    totalAssessments,
    assignedAssessments,
    evaluatedAssessments,
    avgAssessmentScore: Number((assessmentAvgAgg._avg.totalScore || 0).toFixed(1)),
    totalVideoRooms,
    liveVideoRooms,
    endedVideoRooms,
    totalRecordings,
    interviewsByCreator: interviewsByCreator.map((r) => ({
      userId: r.interviewerUserId,
      count: r._count.id,
    })),
    assessmentsByCreator: assessmentsByCreator.map((r) => ({
      userId: r.createdByUserId,
      count: r._count.id,
    })),
    videoRoomsByCreator: videoRoomsByCreator.map((r) => ({
      userId: r.createdByUserId,
      count: r._count.id,
    })),
  };
}

export async function listPortalInterviews(userId, email, correlationId) {
  const ownerWhere = buildPortalOwnerWhere(userId, email);
  const items = await prisma.interview.findMany({
    where: ownerWhere,
    include: {
      _count: { select: { questions: true, answers: true } },
      report: {
        select: {
          averageScore: true,
          executiveSummary: true,
          recommendationNote: true,
          generatedAt: true,
        },
      },
      questions: {
        orderBy: { orderIndex: 'asc' },
        select: {
          id: true,
          orderIndex: true,
          category: true,
          difficulty: true,
          questionText: true,
          answer: { select: { id: true } },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const jobIds = [...new Set(items.map((i) => i.jobId))];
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

  return items.map((item) => ({
    ...item,
    job: jobsMap.get(item.jobId) || null,
  }));
}

export async function getPortalInterviewDetail(userId, email, interviewId, correlationId) {
  const ownerWhere = buildPortalOwnerWhere(userId, email);
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, ...ownerWhere },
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
  if (!interview) throw new ApiError(404, 'AI Interview not found', 'INTERVIEW_NOT_FOUND');

  const job = await fetchInternal(
    `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${interview.jobId}`,
    interview.companyId,
    correlationId
  );

  const isFinished = ['COMPLETED', 'EVALUATED', 'ABANDONED'].includes(interview.status);
  return {
    ...interview,
    job,
    questions: interview.questions.map((q) => sanitizeQuestionForCandidate(q, !isFinished)),
  };
}

export async function startPortalBotInterview(userId, email, interviewId, correlationId) {
  const ownerWhere = buildPortalOwnerWhere(userId, email);
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, ...ownerWhere },
    include: { questions: { orderBy: { orderIndex: 'asc' } } },
  });
  if (!interview) throw new ApiError(404, 'AI Interview not found', 'INTERVIEW_NOT_FOUND');

  if (['COMPLETED', 'EVALUATED', 'ABANDONED'].includes(interview.status)) {
    return getPortalInterviewDetail(userId, email, interviewId, correlationId);
  }

  const [job, candidate] = await Promise.all([
    fetchInternal(
      `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${interview.jobId}`,
      interview.companyId,
      correlationId
    ),
    fetchInternal(
      `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/${interview.candidateId}`,
      interview.companyId,
      correlationId
    ),
  ]);

  const existingTranscript = Array.isArray(interview.conversationTranscript)
    ? interview.conversationTranscript
    : [];
  const nextTranscript =
    existingTranscript.length > 0
      ? existingTranscript
      : buildInitialTranscript(candidate?.fullName, job?.title || interview.title, interview.questions);

  await prisma.interview.update({
    where: { id: interview.id },
    data: {
      status: 'IN_PROGRESS',
      conversationTranscript: nextTranscript,
    },
  });

  return getPortalInterviewDetail(userId, email, interviewId, correlationId);
}

export async function submitBotTurn(userId, email, interviewId, input, correlationId) {
  const ownerWhere = buildPortalOwnerWhere(userId, email);
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, ...ownerWhere },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
        include: { answer: true },
      },
    },
  });
  if (!interview) throw new ApiError(404, 'AI Interview not found', 'INTERVIEW_NOT_FOUND');
  if (interview.status === 'ABANDONED') {
    throw new ApiError(400, 'This AI interview was abandoned due to proctoring violations', 'INTERVIEW_ABANDONED');
  }
  if (['COMPLETED', 'EVALUATED'].includes(interview.status)) {
    throw new ApiError(400, 'This AI interview has already been completed', 'INTERVIEW_COMPLETED');
  }

  const questionIndex = interview.questions.findIndex((q) => q.id === input.questionId);
  if (questionIndex === -1) {
    throw new ApiError(400, 'Question does not belong to this interview', 'INVALID_QUESTION');
  }
  const currentQuestion = interview.questions[questionIndex];
  const nextQuestion = interview.questions[questionIndex + 1] || null;
  const remainingQuestionsCount = interview.questions.length - 1 - questionIndex;

  if (input.isFollowUp) {
    const baseText = currentQuestion.answer?.answerText || '';
    const combinedText = baseText
      ? `${baseText}\n\n[Follow-up Answer]: ${input.answerText}`
      : input.answerText;

    await prisma.$transaction([
      prisma.interviewQuestion.update({
        where: { id: currentQuestion.id },
        data: { followUpAnswer: input.answerText },
      }),
      prisma.interviewAnswer.upsert({
        where: { questionId: currentQuestion.id },
        update: {
          answerText: combinedText,
          submittedByUserId: userId,
          submittedAt: new Date(),
        },
        create: {
          interviewId: interview.id,
          questionId: currentQuestion.id,
          answerText: combinedText,
          submittedByUserId: userId,
        },
      }),
    ]);
  } else {
    await prisma.interviewAnswer.upsert({
      where: { questionId: currentQuestion.id },
      update: {
        answerText: input.answerText,
        submittedByUserId: userId,
        submittedAt: new Date(),
      },
      create: {
        interviewId: interview.id,
        questionId: currentQuestion.id,
        answerText: input.answerText,
        submittedByUserId: userId,
      },
    });
  }

  const [job, candidate] = await Promise.all([
    fetchInternal(
      `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${interview.jobId}`,
      interview.companyId,
      correlationId
    ),
    fetchInternal(
      `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/${interview.candidateId}`,
      interview.companyId,
      correlationId
    ),
  ]);

  let botResponse = {
    botReply: nextQuestion
      ? `Thank you for sharing that perspective. Let's move on to the next question.`
      : `Thank you for walking me through your experience today! Let's wrap up and finalize your evaluation.`,
    needsFollowUp: false,
    followUpQuestion: '',
    keyPointsCovered: [],
  };

  try {
    const prompts = buildBotTurnPrompts({
      job,
      candidateName: candidate?.fullName,
      question: currentQuestion,
      candidateAnswer: input.answerText,
      isFollowUpTurn: Boolean(input.isFollowUp),
      remainingQuestionsCount,
    });

    const aiRes = await generateStructuredJson({
      client: grokClient,
      model: env.GROK_CHAT_MODEL,
      ...prompts,
      schema: botTurnOutputSchema,
      temperature: 0.4,
    });
    if (aiRes?.data) {
      botResponse = {
        ...aiRes.data,
        botReply: stripMarkdownSymbols(aiRes.data.botReply),
        followUpQuestion: stripMarkdownSymbols(aiRes.data.followUpQuestion || ''),
        needsFollowUp: input.isFollowUp ? false : Boolean(aiRes.data.needsFollowUp && aiRes.data.followUpQuestion),
      };
    }
  } catch {
    // Graceful conversational fallback so candidate interview flow never stalls
  }

  const transcript = Array.isArray(interview.conversationTranscript)
    ? [...interview.conversationTranscript]
    : [];

  const now = new Date().toISOString();
  const turnOffset = typeof input.offsetSeconds === 'number' ? Math.max(0, Math.round(input.offsetSeconds)) : null;
  transcript.push({
    id: `cand-${currentQuestion.id}-${Date.now()}`,
    sender: 'CANDIDATE',
    speaker: candidate?.fullName || 'Candidate',
    questionId: currentQuestion.id,
    isFollowUp: Boolean(input.isFollowUp),
    text: input.answerText,
    offsetSeconds: turnOffset,
    timestamp: now,
  });

  transcript.push({
    id: `bot-ack-${currentQuestion.id}-${Date.now() + 1}`,
    sender: 'BOT',
    speaker: 'Aria (HireSense AI)',
    questionId: currentQuestion.id,
    isFollowUp: botResponse.needsFollowUp,
    text: botResponse.botReply,
    offsetSeconds: turnOffset,
    timestamp: new Date().toISOString(),
  });

  let completed = false;
  if (botResponse.needsFollowUp && botResponse.followUpQuestion) {
    await prisma.interviewQuestion.update({
      where: { id: currentQuestion.id },
      data: { followUpQuestion: botResponse.followUpQuestion },
    });
  } else if (nextQuestion) {
    transcript.push({
      id: `bot-q-${nextQuestion.id}`,
      sender: 'BOT',
      speaker: 'Aria (HireSense AI)',
      questionId: nextQuestion.id,
      orderIndex: nextQuestion.orderIndex,
      category: nextQuestion.category,
      difficulty: nextQuestion.difficulty,
      text: `Question ${nextQuestion.orderIndex} (${nextQuestion.category}): ${nextQuestion.questionText}`,
      offsetSeconds: turnOffset,
      timestamp: new Date().toISOString(),
    });
  } else {
    completed = true;
  }

  await prisma.interview.update({
    where: { id: interview.id },
    data: {
      status: completed ? 'COMPLETED' : 'IN_PROGRESS',
      ...(completed ? { completedAt: new Date() } : {}),
      conversationTranscript: transcript,
    },
  });

  return {
    botReply: botResponse.botReply,
    needsFollowUp: botResponse.needsFollowUp,
    followUpQuestion: botResponse.needsFollowUp ? botResponse.followUpQuestion : '',
    nextQuestion: !botResponse.needsFollowUp && nextQuestion ? sanitizeQuestionForCandidate(nextQuestion, true) : null,
    completed,
    conversationTranscript: transcript,
  };
}

export async function completeAndEvaluateBotInterview(userId, email, interviewId, correlationId) {
  const ownerWhere = buildPortalOwnerWhere(userId, email);
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, ...ownerWhere },
    include: { answers: true },
  });
  if (!interview) throw new ApiError(404, 'AI Interview not found', 'INTERVIEW_NOT_FOUND');
  if (interview.status === 'ABANDONED') {
    throw new ApiError(400, 'Interview was abandoned due to proctoring violations', 'INTERVIEW_ABANDONED');
  }

  if (interview.answers.length === 0) {
    throw new ApiError(400, 'Please answer at least one question before finishing the interview', 'NO_ANSWERS');
  }

  if (interview.status !== 'EVALUATED') {
    await prisma.interview.update({
      where: { id: interview.id },
      data: {
        status: 'COMPLETED',
        completedAt: interview.completedAt || new Date(),
      },
    });
    await evaluateInterview(interview.companyId, interview.id, correlationId);
  }

  return getPortalInterviewDetail(userId, email, interviewId, correlationId);
}

function summarizeProctoring(events, tabSwitchCount) {
  return {
    tabSwitchCount,
    multipleFaceAlerts: events.filter((e) => e.eventType === 'MULTIPLE_FACES').length,
    offCenterAlerts: events.filter((e) => e.eventType === 'OFF_CENTER').length,
    noFaceAlerts: events.filter((e) => e.eventType === 'NO_FACE').length,
    totalEvents: events.length,
  };
}

export async function recordPortalProctoringEvent(userId, email, interviewId, input) {
  const ownerWhere = buildPortalOwnerWhere(userId, email);
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, ...ownerWhere },
  });
  if (!interview) throw new ApiError(404, 'AI Interview not found', 'INTERVIEW_NOT_FOUND');

  const existingEvents = Array.isArray(interview.proctoringEvents) ? [...interview.proctoringEvents] : [];
  const isTabEvent = input.eventType === 'TAB_SWITCH' || input.eventType === 'WINDOW_BLUR';
  const nextTabCount = isTabEvent ? interview.tabSwitchCount + 1 : interview.tabSwitchCount;
  const maxAllowed = interview.maxTabSwitches || 3;

  const newEvent = {
    id: `proc-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    eventType: input.eventType,
    message:
      input.message ||
      (isTabEvent
        ? `Tab/window switch detected (${nextTabCount}/${maxAllowed})`
        : input.eventType.replace(/_/g, ' ')),
    faceCount: input.faceCount ?? null,
    offsetSeconds:
      typeof input.offsetSeconds === 'number' ? Math.max(0, Math.round(input.offsetSeconds)) : null,
    metadata: input.metadata || null,
    timestamp: new Date().toISOString(),
  };

  existingEvents.push(newEvent);
  const summary = summarizeProctoring(existingEvents, nextTabCount);
  const shouldAbandon =
    interview.status !== 'ABANDONED' &&
    interview.status !== 'EVALUATED' &&
    interview.status !== 'COMPLETED' &&
    nextTabCount > maxAllowed;

  const transcript = Array.isArray(interview.conversationTranscript)
    ? [...interview.conversationTranscript]
    : [];
  if (shouldAbandon) {
    transcript.push({
      id: `sys-abandoned-${Date.now()}`,
      sender: 'BOT',
      speaker: 'Proctoring System',
      text: `Interview automatically abandoned: exceeded maximum allowed tab switches (${nextTabCount}/${maxAllowed}).`,
      offsetSeconds: newEvent.offsetSeconds,
      timestamp: new Date().toISOString(),
    });
  }

  const updated = await prisma.interview.update({
    where: { id: interview.id },
    data: {
      tabSwitchCount: nextTabCount,
      proctoringEvents: existingEvents,
      proctoringSummary: summary,
      ...(shouldAbandon
        ? {
            status: 'ABANDONED',
            abandonedReason: `Exceeded maximum allowed tab switches (${nextTabCount}/${maxAllowed})`,
            abandonedAt: new Date(),
            conversationTranscript: transcript,
          }
        : {}),
    },
  });

  return {
    status: updated.status,
    tabSwitchCount: updated.tabSwitchCount,
    maxTabSwitches: updated.maxTabSwitches,
    abandoned: updated.status === 'ABANDONED',
    abandonedReason: updated.abandonedReason,
    proctoringSummary: updated.proctoringSummary,
    proctoringEvents: updated.proctoringEvents,
  };
}

export async function abandonPortalInterview(userId, email, interviewId, input) {
  const ownerWhere = buildPortalOwnerWhere(userId, email);
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, ...ownerWhere },
  });
  if (!interview) throw new ApiError(404, 'AI Interview not found', 'INTERVIEW_NOT_FOUND');

  if (['COMPLETED', 'EVALUATED'].includes(interview.status)) {
    return interview;
  }

  const existingEvents = Array.isArray(interview.proctoringEvents) ? [...interview.proctoringEvents] : [];
  const nextTabCount = Math.max(interview.tabSwitchCount, input.tabSwitchCount || 0);
  existingEvents.push({
    id: `proc-abandon-${Date.now()}`,
    eventType: 'PROCTORING_INFO',
    message: input.reason || 'Interview abandoned due to proctoring limit exceeded',
    offsetSeconds:
      typeof input.offsetSeconds === 'number' ? Math.max(0, Math.round(input.offsetSeconds)) : null,
    timestamp: new Date().toISOString(),
  });

  return prisma.interview.update({
    where: { id: interview.id },
    data: {
      status: 'ABANDONED',
      tabSwitchCount: nextTabCount,
      abandonedReason: input.reason || 'Exceeded proctoring rules',
      abandonedAt: new Date(),
      proctoringEvents: existingEvents,
      proctoringSummary: summarizeProctoring(existingEvents, nextTabCount),
    },
  });
}

export async function uploadPortalInterviewRecording(userId, email, interviewId, file, body = {}) {
  if (!file || !file.buffer) {
    throw new ApiError(400, 'Video recording file is required', 'MISSING_RECORDING');
  }

  const ownerWhere = buildPortalOwnerWhere(userId, email);
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, ...ownerWhere },
  });
  if (!interview) throw new ApiError(404, 'AI Interview not found', 'INTERVIEW_NOT_FOUND');

  const stored = await uploadInterviewVideoRecording({
    companyId: interview.companyId,
    interviewId: interview.id,
    buffer: file.buffer,
    mimeType: file.mimetype || 'video/webm',
    originalName: file.originalname || `ai-interview-${interview.id}.webm`,
  });

  let parsedEvents = Array.isArray(interview.proctoringEvents) ? interview.proctoringEvents : [];
  if (body.proctoringEvents) {
    try {
      const clientEvents =
        typeof body.proctoringEvents === 'string'
          ? JSON.parse(body.proctoringEvents)
          : body.proctoringEvents;
      if (Array.isArray(clientEvents) && clientEvents.length > parsedEvents.length) {
        parsedEvents = clientEvents;
      }
    } catch {
      // ignore malformed optional payload
    }
  }

  const durationSeconds = body.durationSeconds
    ? Number(body.durationSeconds)
    : stored.durationSeconds;

  const updated = await prisma.interview.update({
    where: { id: interview.id },
    data: {
      recordingUrl: stored.url,
      recordingPublicId: stored.publicId,
      recordingProvider: stored.provider,
      recordingMimeType: stored.mimeType,
      recordingSizeBytes: stored.bytes,
      recordingDurationSeconds: Number.isFinite(durationSeconds) ? Math.round(durationSeconds) : null,
      proctoringEvents: parsedEvents,
      proctoringSummary: summarizeProctoring(parsedEvents, interview.tabSwitchCount),
    },
  });

  return {
    interviewId: updated.id,
    recordingUrl: updated.recordingUrl,
    recordingProvider: updated.recordingProvider,
    recordingPublicId: updated.recordingPublicId,
    recordingSizeBytes: updated.recordingSizeBytes,
    recordingDurationSeconds: updated.recordingDurationSeconds,
  };
}

export async function streamInterviewRecording(companyId, interviewId, res) {
  const interview = await prisma.interview.findFirst({
    where: { id: interviewId, companyId },
  });
  if (!interview || !interview.recordingUrl) {
    throw new ApiError(404, 'Interview recording not found', 'RECORDING_NOT_FOUND');
  }

  if (interview.recordingProvider === 'CLOUDINARY' || interview.recordingUrl.startsWith('http')) {
    return res.redirect(interview.recordingUrl);
  }

  if (!fs.existsSync(interview.recordingUrl)) {
    throw new ApiError(404, 'Local recording file not found', 'RECORDING_FILE_MISSING');
  }
  res.setHeader('Content-Type', interview.recordingMimeType || 'video/webm');
  return fs.createReadStream(interview.recordingUrl).pipe(res);
}
