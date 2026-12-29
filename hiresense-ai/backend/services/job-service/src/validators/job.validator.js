import { z } from 'zod';

const skillItemSchema = z.object({
  skillName: z.string().min(1).max(80).trim(),
  isRequired: z.boolean().default(true),
  weight: z.coerce.number().min(0.1).max(5).default(1.0),
});

const requirementItemSchema = z.object({
  category: z.enum(['EDUCATION', 'EXPERIENCE', 'CERTIFICATION', 'RESPONSIBILITY']).default('RESPONSIBILITY'),
  description: z.string().min(1).max(500).trim(),
  isMandatory: z.boolean().default(true),
});

export const createJobSchema = {
  body: z.object({
    title: z.string().min(2).max(150).trim(),
    department: z.string().min(2).max(100).trim(),
    description: z.string().min(20).max(20000).trim(),
    employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP']).default('FULL_TIME'),
    workMode: z.enum(['REMOTE', 'HYBRID', 'ONSITE']).default('HYBRID'),
    location: z.string().min(2).max(120).trim(),
    minExperienceYears: z.coerce.number().min(0).max(50).default(0),
    maxExperienceYears: z.coerce.number().min(0).max(50).optional().nullable(),
    salaryRange: z
      .object({
        min: z.coerce.number().nonnegative().optional(),
        max: z.coerce.number().nonnegative().optional(),
        currency: z.string().default('USD'),
      })
      .optional()
      .nullable(),
    status: z.enum(['DRAFT', 'PUBLISHED', 'ON_HOLD', 'CLOSED']).default('DRAFT'),
    skills: z.array(skillItemSchema).default([]),
    requirements: z.array(requirementItemSchema).default([]),
  }),
};

export const updateJobSchema = {
  body: createJobSchema.body.partial(),
};

export const updateJobStatusSchema = {
  body: z.object({
    status: z.enum(['DRAFT', 'PUBLISHED', 'ON_HOLD', 'CLOSED']),
  }),
};

export const aiGenerateJdSchema = {
  body: z.object({
    title: z.string().min(2).max(150).trim(),
    department: z.string().min(2).max(100).trim(),
    experienceYears: z.coerce.number().min(0).max(40).default(3),
    employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP']).default('FULL_TIME'),
    workMode: z.enum(['REMOTE', 'HYBRID', 'ONSITE']).default('HYBRID'),
    location: z.string().min(2).max(120).default('Remote'),
    keySkills: z.array(z.string().min(1)).default([]),
    notes: z.string().max(1000).optional(),
  }),
};
