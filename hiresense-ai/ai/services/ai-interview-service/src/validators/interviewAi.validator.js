import { z } from 'zod';

export const generateQuestionsSchema = {
  body: z.object({
    jobId: z.string().uuid(),
    candidateId: z.string().uuid(),
    interviewType: z.enum(['TECHNICAL', 'BEHAVIORAL', 'HR', 'MIXED']).default('MIXED'),
    questionCount: z.coerce.number().int().min(3).max(15).default(6),
  }),
};

export const createInterviewSchema = {
  body: z.object({
    jobId: z.string().uuid(),
    candidateId: z.string().uuid(),
    applicationId: z.string().uuid().optional(),
    title: z.string().min(2).max(150).trim(),
    mode: z.enum(['AI_BOT', 'MANUAL']).default('AI_BOT'),
    interviewType: z.enum(['TECHNICAL', 'BEHAVIORAL', 'HR', 'MIXED']).default('MIXED'),
    scheduledAt: z.string().datetime().optional(),
    questions: z
      .array(
        z.object({
          category: z.enum(['TECHNICAL', 'SCENARIO', 'BEHAVIORAL', 'HR']),
          difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).default('MEDIUM'),
          questionText: z.string().min(5),
          expectedKeyPoints: z.array(z.string()).default([]),
          rationale: z.string().optional(),
        })
      )
      .min(1),
  }),
};

export const botTurnSchema = {
  body: z.object({
    questionId: z.string().uuid(),
    answerText: z.string().min(1).max(10000).trim(),
    isFollowUp: z.boolean().default(false),
    offsetSeconds: z.coerce.number().min(0).optional(),
  }),
};

export const proctoringEventSchema = {
  body: z.object({
    eventType: z.enum([
      'TAB_SWITCH',
      'WINDOW_BLUR',
      'MULTIPLE_FACES',
      'NO_FACE',
      'OFF_CENTER',
      'CAMERA_DENIED',
      'PROCTORING_INFO',
    ]),
    message: z.string().max(500).optional(),
    faceCount: z.coerce.number().int().min(0).max(20).optional(),
    offsetSeconds: z.coerce.number().min(0).optional(),
    metadata: z.record(z.any()).optional(),
  }),
};

export const abandonInterviewSchema = {
  body: z.object({
    reason: z.string().min(3).max(500).optional(),
    tabSwitchCount: z.coerce.number().int().min(0).optional(),
    offsetSeconds: z.coerce.number().min(0).optional(),
  }),
};

export const submitAnswersSchema = {
  body: z.object({
    answers: z
      .array(
        z.object({
          questionId: z.string().uuid(),
          answerText: z.string().min(1).max(10000),
          recordingNotes: z.string().max(2000).optional(),
        })
      )
      .min(1),
  }),
};

export const generatedQuestionsOutputSchema = z.object({
  questions: z.array(
    z.object({
      category: z.enum(['TECHNICAL', 'SCENARIO', 'BEHAVIORAL', 'HR']),
      difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).default('MEDIUM'),
      questionText: z.string(),
      expectedKeyPoints: z.array(z.string()).default([]),
      rationale: z.string().default(''),
    })
  ),
});

export const botTurnOutputSchema = z.object({
  botReply: z.string(),
  needsFollowUp: z.boolean().default(false),
  followUpQuestion: z.string().default(''),
  keyPointsCovered: z.array(z.string()).default([]),
});

export const rubricEvaluationOutputSchema = z.object({
  technicalCorrectness: z.number().min(0).max(10),
  problemSolving: z.number().min(0).max(10),
  communication: z.number().min(0).max(10),
  relevance: z.number().min(0).max(10),
  depthOfKnowledge: z.number().min(0).max(10),
  overallScore: z.number().min(0).max(10),
  explanation: z.string(),
  strengths: z.array(z.string()).default([]),
  weaknesses: z.array(z.string()).default([]),
  suggestedImprovements: z.array(z.string()).default([]),
});

export const reportSynthesisOutputSchema = z.object({
  executiveSummary: z.string(),
  strengthsSummary: z.array(z.string()).default([]),
  areasOfConcern: z.array(z.string()).default([]),
  recommendationNote: z.string(),
});
