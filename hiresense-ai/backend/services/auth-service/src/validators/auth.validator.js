import { z } from 'zod';

export const registerSchema = {
  body: z.object({
    email: z.string().email().toLowerCase().trim(),
    password: z.string().min(8, 'Password must be at least 8 characters').max(128),
    firstName: z.string().min(1).max(80).trim(),
    lastName: z.string().min(1).max(80).trim(),
    role: z.enum(['COMPANY_ADMIN', 'RECRUITER', 'INTERVIEWER', 'CANDIDATE']).optional(),
  }),
};

export const loginSchema = {
  body: z.object({
    email: z.string().email().toLowerCase().trim(),
    password: z.string().min(1),
  }),
};

export const refreshSchema = {
  body: z.object({
    refreshToken: z.string().min(10),
  }),
};

export const forgotPasswordSchema = {
  body: z.object({
    email: z.string().email().toLowerCase().trim(),
  }),
};

export const resetPasswordSchema = {
  body: z.object({
    token: z.string().min(10),
    password: z.string().min(8).max(128),
  }),
};

export const updateProfileSchema = {
  body: z.object({
    firstName: z.string().min(1).max(80).trim().optional(),
    lastName: z.string().min(1).max(80).trim().optional(),
    currentPassword: z.string().optional(),
    newPassword: z.string().min(8).max(128).optional(),
  }),
};

export const assignCompanySchema = {
  body: z.object({
    companyId: z.string().uuid(),
    role: z.enum(['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'INTERVIEWER', 'CANDIDATE']).optional(),
  }),
};

export const createCompanyUserSchema = {
  body: z.object({
    email: z.string().email().toLowerCase().trim(),
    password: z.string().min(8, 'Password must be at least 8 characters').max(128),
    firstName: z.string().min(1).max(80).trim(),
    lastName: z.string().min(1).max(80).trim(),
    companyId: z.string().uuid(),
    role: z.enum(['COMPANY_ADMIN', 'RECRUITER', 'INTERVIEWER']).default('RECRUITER'),
  }),
};
