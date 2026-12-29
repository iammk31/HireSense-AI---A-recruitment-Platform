import { z } from 'zod';

const emailListSchema = z
  .array(z.string().email().toLowerCase().trim())
  .min(1, 'Register at least one email address')
  .max(10, 'Maximum 10 participants can be registered on an interview link');

export const createVideoRoomSchema = {
  body: z.object({
    title: z.string().min(2).max(180).trim(),
    jobId: z.string().uuid().optional().nullable(),
    candidateId: z.string().uuid().optional().nullable(),
    scheduledAt: z.string().datetime().optional().nullable(),
    maxParticipants: z.coerce.number().int().min(2).max(10).default(10),
    allowedEmails: emailListSchema,
  }),
};

export const updateVideoRoomEmailsSchema = {
  body: z.object({
    allowedEmails: emailListSchema,
  }),
};

export const updateVideoRoomStatusSchema = {
  body: z.object({
    status: z.enum(['SCHEDULED', 'LIVE', 'ENDED']),
  }),
};

export const sendVideoInvitesSchema = {
  body: z.object({
    sendToAll: z.boolean().optional().default(false),
    recipients: z
      .array(
        z.object({
          email: z.string().email().toLowerCase().trim(),
          role: z.enum(['CANDIDATE', 'INTERVIEWER', 'HR', 'OTHER']).default('OTHER'),
        })
      )
      .optional()
      .default([]),
    customMessage: z.string().max(1000).optional(),
  }),
};
