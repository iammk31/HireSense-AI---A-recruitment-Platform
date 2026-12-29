import { env } from './env.js';

/**
 * 1:1 Service Registry mapping frontend/src/constants/apiConfig.js SERVICE_PREFIXES
 * to backend & AI microservice URLs loaded from .env.
 */
export const SERVICE_REGISTRY = Object.freeze([
  {
    key: 'AUTH',
    prefix: `${env.API_PREFIX}${env.GATEWAY_AUTH_PREFIX}`,
    target: env.AUTH_SERVICE_URL,
    layer: 'backend',
    requiresJwt: false, // fine-grained public/protected rules applied in gateway auth middleware
  },
  {
    key: 'COMPANY',
    prefix: `${env.API_PREFIX}${env.GATEWAY_COMPANY_PREFIX}`,
    target: env.COMPANY_SERVICE_URL,
    layer: 'backend',
    requiresJwt: true,
  },
  {
    key: 'JOBS',
    prefix: `${env.API_PREFIX}${env.GATEWAY_JOBS_PREFIX}`,
    target: env.JOB_SERVICE_URL,
    layer: 'backend',
    requiresJwt: true,
  },
  {
    key: 'CANDIDATES',
    prefix: `${env.API_PREFIX}${env.GATEWAY_CANDIDATES_PREFIX}`,
    target: env.CANDIDATE_SERVICE_URL,
    layer: 'backend',
    requiresJwt: true,
  },
  {
    key: 'AI_RESUME',
    prefix: `${env.API_PREFIX}${env.GATEWAY_AI_RESUME_PREFIX}`,
    target: env.AI_RESUME_SERVICE_URL,
    layer: 'ai',
    requiresJwt: true,
  },
  {
    key: 'AI_INTERVIEW',
    prefix: `${env.API_PREFIX}${env.GATEWAY_AI_INTERVIEW_PREFIX}`,
    target: env.AI_INTERVIEW_SERVICE_URL,
    layer: 'ai',
    requiresJwt: true,
  },
  {
    key: 'ANALYTICS',
    prefix: `${env.API_PREFIX}${env.GATEWAY_ANALYTICS_PREFIX}`,
    target: env.ANALYTICS_SERVICE_URL,
    layer: 'backend',
    requiresJwt: true,
  },
  {
    key: 'NOTIFICATIONS',
    prefix: `${env.API_PREFIX}${env.GATEWAY_NOTIFICATIONS_PREFIX}`,
    target: env.NOTIFICATION_SERVICE_URL,
    layer: 'backend',
    requiresJwt: true,
  },
]);
