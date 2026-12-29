import { z } from 'zod';

export const generateAssessmentSchema = {
  body: z.object({
    jobId: z.string().uuid(),
    candidateId: z.string().uuid().optional(),
    mcqCount: z.coerce.number().int().min(0).max(20).default(5),
    codingCount: z.coerce.number().int().min(0).max(6).default(2),
    difficulty: z.enum(['EASY', 'MEDIUM', 'HARD', 'MIXED']).default('MEDIUM'),
    durationMinutes: z.coerce.number().int().min(10).max(180).default(45),
    allowedLanguages: z.array(z.string()).min(1).default([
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
    ]),
  }),
};

export const createAssessmentSchema = {
  body: z.object({
    jobId: z.string().uuid(),
    candidateId: z.string().uuid(),
    applicationId: z.string().uuid().optional(),
    title: z.string().min(2).max(180).trim(),
    description: z.string().max(1000).optional(),
    difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).default('MEDIUM'),
    durationMinutes: z.coerce.number().int().min(10).max(180).default(45),
    allowedLanguages: z.array(z.string()).min(1).default([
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
    ]),
    questions: z
      .array(
        z.object({
          questionType: z.enum(['MCQ', 'CODING']),
          difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).default('MEDIUM'),
          topic: z.string().optional().default('General'),
          points: z.coerce.number().int().min(1).max(100).default(10),
          questionText: z.string().min(5),
          options: z.array(z.string()).optional().nullable(),
          correctOptionIndex: z.coerce.number().int().min(0).max(5).optional().nullable(),
          explanation: z.string().optional().nullable(),
          constraints: z.string().optional().nullable(),
          starterCode: z.record(z.string()).optional().nullable(),
          testCases: z
            .array(
              z.object({
                input: z.string().default(''),
                expectedOutput: z.string().default(''),
                isHidden: z.boolean().default(false),
              })
            )
            .optional()
            .nullable(),
        })
      )
      .min(1),
  }),
};

export const runCompilerSchema = {
  body: z.object({
    language: z.string().min(1),
    sourceCode: z.string().min(1).max(50000),
    stdin: z.string().max(10000).optional().default(''),
    testCases: z
      .array(
        z.object({
          input: z.string().default(''),
          expectedOutput: z.string().default(''),
          isHidden: z.boolean().default(false),
        })
      )
      .optional(),
  }),
};

export const submitAssessmentSchema = {
  body: z.object({
    mcqAnswers: z
      .array(
        z.object({
          questionId: z.string().uuid(),
          selectedOptionIndex: z.coerce.number().int().min(0).max(5),
        })
      )
      .default([]),
    codingAnswers: z
      .array(
        z.object({
          questionId: z.string().uuid(),
          language: z.string().min(1),
          sourceCode: z.string().max(50000),
        })
      )
      .default([]),
  }),
};

export const generatedAssessmentOutputSchema = z.object({
  questions: z.array(
    z.object({
      questionType: z.enum(['MCQ', 'CODING']),
      difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).default('MEDIUM'),
      topic: z.string().default('General'),
      points: z.coerce.number().int().min(1).max(100).default(10),
      questionText: z.string(),
      options: z.array(z.string()).optional().nullable(),
      correctOptionIndex: z.coerce.number().int().min(0).max(5).optional().nullable(),
      explanation: z.string().optional().default(''),
      constraints: z.string().optional().default(''),
      starterCode: z.record(z.string()).optional().nullable(),
      testCases: z
        .array(
          z.object({
            input: z.string().default(''),
            expectedOutput: z.string().default(''),
            isHidden: z.boolean().default(false),
          })
        )
        .optional()
        .nullable(),
    })
  ),
});

export const assessmentEvalOutputSchema = z.object({
  overallFeedback: z.string(),
  codingReviews: z
    .array(
      z.object({
        questionId: z.string(),
        review: z.string(),
      })
    )
    .default([]),
});
