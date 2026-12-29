import { z } from 'zod';

export const createCompanySchema = {
  body: z.object({
    name: z.string().min(2).max(120).trim(),
    industry: z.string().max(80).trim().optional(),
    size: z.string().max(40).trim().optional(),
    website: z.string().url().optional().or(z.literal('')),
    description: z.string().max(2000).optional(),
  }),
};

export const updateCompanySchema = {
  body: z.object({
    name: z.string().min(2).max(120).trim().optional(),
    industry: z.string().max(80).trim().optional(),
    size: z.string().max(40).trim().optional(),
    website: z.string().url().optional().or(z.literal('')),
    logoUrl: z.string().url().optional().or(z.literal('')),
    description: z.string().max(2000).optional(),
  }),
};

export const inviteMemberSchema = {
  body: z.object({
    email: z.string().email().toLowerCase().trim(),
    role: z.enum(['COMPANY_ADMIN', 'RECRUITER', 'INTERVIEWER']),
  }),
};

export const updateMemberRoleSchema = {
  body: z.object({
    role: z.enum(['COMPANY_ADMIN', 'RECRUITER', 'INTERVIEWER']),
    permissions: z.record(z.boolean()).optional(),
  }),
};

export const updateSettingsSchema = {
  body: z.object({
    aiAutoScreenEnabled: z.boolean().optional(),
    minShortlistScoreHint: z.coerce.number().int().min(0).max(100).optional(),
    emailNotificationsEnabled: z.boolean().optional(),
    inAppNotificationsEnabled: z.boolean().optional(),
    dataRetentionDays: z.coerce.number().int().min(30).max(3650).optional(),
  }),
};
