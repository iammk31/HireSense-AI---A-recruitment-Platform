import { z } from 'zod';

export const updateCandidateSchema = {
  body: z.object({
    fullName: z.string().min(2).max(120).trim().optional(),
    phone: z.string().max(40).optional().nullable(),
    location: z.string().max(120).optional().nullable(),
    currentTitle: z.string().max(120).optional().nullable(),
    totalExperienceYears: z.coerce.number().min(0).max(60).optional().nullable(),
    linkedinUrl: z.string().url().optional().or(z.literal('')).nullable(),
    githubUrl: z.string().url().optional().or(z.literal('')).nullable(),
    portfolioUrl: z.string().url().optional().or(z.literal('')).nullable(),
  }),
};

export const updateApplicationStatusSchema = {
  body: z.object({
    status: z.enum(['APPLIED', 'SCREENING', 'SHORTLISTED', 'INTERVIEWING', 'OFFER', 'REJECTED', 'HIRED']),
    reason: z.string().max(500).optional(),
    recruiterNotes: z.string().max(2000).optional(),
  }),
};

export const updatePortalProfileSchema = {
  body: z.object({
    fullName: z.string().min(2).max(120).trim().optional(),
    phone: z.string().max(40).optional().nullable(),
    location: z.string().max(120).optional().nullable(),
    currentTitle: z.string().max(120).optional().nullable(),
    totalExperienceYears: z.coerce.number().min(0).max(60).optional().nullable(),
    linkedinUrl: z.string().url().optional().or(z.literal('')).nullable(),
    githubUrl: z.string().url().optional().or(z.literal('')).nullable(),
    portfolioUrl: z.string().url().optional().or(z.literal('')).nullable(),
  }),
};
