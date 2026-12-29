import { z } from 'zod';
import { baseServiceEnvSchema } from '@hiresense/backend-shared';

export function normalizeBaseUrl(rawUrl, fallback = 'https://api.groq.com/openai/v1') {
  const target = (rawUrl || fallback).trim();
  return target.replace(/\/chat\/completions\/?$/i, '').replace(/\/+$/, '');
}

export const baseAiEnvObject = baseServiceEnvSchema.extend({
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_MODEL: z.string().optional(),
  OPENAI_URL: z.string().optional(),

  GROK_API_KEY: z.string().optional(),
  GROK_BASE_URL: z.string().optional(),
  GROK_CHAT_MODEL: z.string().optional(),
  GROK_REASONING_MODEL: z.string().optional(),
  GROK_EMBEDDING_MODEL: z.string().default('text-embedding-3-small'),

  EMBEDDING_PROVIDER: z.enum(['openai', 'grok', 'local']).default('openai'),
  EMBEDDING_DIMENSIONS: z.coerce.number().int().positive().default(1536),
  EMBEDDING_API_KEY: z.string().optional(),
  EMBEDDING_BASE_URL: z.string().optional(),
  AI_REQUEST_TIMEOUT_MS: z.coerce.number().int().positive().default(60000),
});

export function createAiEnvSchema(extraShape = {}) {
  return baseAiEnvObject
    .extend(extraShape)
    .transform((data) => {
      const apiKey = data.OPENAI_API_KEY || data.GROK_API_KEY || '';
      const baseUrl = normalizeBaseUrl(data.OPENAI_URL || data.GROK_BASE_URL);
      const chatModel = data.OPENAI_MODEL || data.GROK_CHAT_MODEL || 'openai/gpt-oss-120b';
      const reasoningModel = data.GROK_REASONING_MODEL || chatModel;
      return {
        ...data,
        OPENAI_API_KEY: apiKey,
        OPENAI_BASE_URL: baseUrl,
        OPENAI_MODEL: chatModel,
        GROK_API_KEY: apiKey,
        GROK_BASE_URL: baseUrl,
        GROK_CHAT_MODEL: chatModel,
        GROK_REASONING_MODEL: reasoningModel,
      };
    })
    .refine((data) => Boolean(data.OPENAI_API_KEY), {
      message: 'OPENAI_API_KEY (or GROK_API_KEY) is required',
      path: ['OPENAI_API_KEY'],
    });
}

export const baseAiEnvSchema = createAiEnvSchema();
