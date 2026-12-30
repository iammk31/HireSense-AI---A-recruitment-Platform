import { z } from 'zod';

export const ragAskSchema = {
  body: z.object({
    question: z.string().min(3).max(1000).trim(),
    jobId: z.string().uuid().optional(),
  }),
};

export const ragContextInternalSchema = {
  body: z.object({
    query: z.string().min(2).max(4000).trim(),
    topK: z.coerce.number().int().min(1).max(12).default(6),
  }),
};

export const generateJdInternalSchema = {
  body: z.object({
    title: z.string().min(2),
    department: z.string().min(2),
    experienceYears: z.coerce.number().min(0).default(3),
    employmentType: z.string().default('FULL_TIME'),
    workMode: z.string().default('HYBRID'),
    location: z.string().default('Remote'),
    keySkills: z.array(z.string()).default([]),
    notes: z.string().optional(),
  }),
};

export const parsedResumeSchema = z.object({
  fullName: z.string().default('Unknown Candidate'),
  email: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  currentTitle: z.string().nullable().optional(),
  totalExperienceYears: z.number().min(0).max(60).nullable().optional(),
  summary: z.string().default(''),
  technicalSkills: z.array(z.string()).default([]),
  softSkills: z.array(z.string()).default([]),
  education: z
    .array(
      z.object({
        institution: z.string().default(''),
        degree: z.string().default(''),
        field: z.string().optional().default(''),
        year: z.string().optional().default(''),
      })
    )
    .default([]),
  experience: z
    .array(
      z.object({
        company: z.string().default(''),
        role: z.string().default(''),
        duration: z.string().optional().default(''),
        highlights: z.array(z.string()).default([]),
      })
    )
    .default([]),
  previousCompanies: z.array(z.string()).default([]),
  projects: z
    .array(
      z.object({
        name: z.string().default(''),
        description: z.string().default(''),
        technologies: z.array(z.string()).default([]),
      })
    )
    .default([]),
  certifications: z.array(z.string()).default([]),
});

export const matchExplanationSchema = z.object({
  explanation: z.string(),
  evidenceSnippets: z.array(z.string()).default([]),
});

export const ragAnswerSchema = z.object({
  answer: z.string(),
  citedChunks: z.array(z.number().int()).default([]),
  groundedInResume: z.boolean().default(true),
});

export const jdDraftSchema = z.object({
  description: z.string(),
  suggestedSkills: z.array(z.string()).default([]),
  responsibilities: z.array(z.string()).default([]),
});
