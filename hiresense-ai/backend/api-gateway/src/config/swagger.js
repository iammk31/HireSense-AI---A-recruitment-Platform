import swaggerUi from 'swagger-ui-express';
import { SERVICE_REGISTRY } from './serviceRegistry.js';

const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'HireSense AI — Enterprise Recruitment API Gateway',
    version: '1.0.0',
    description:
      'Unified API Gateway routing requests across Core Backend microservices (Auth, Company, Jobs, Candidates, Analytics, Notifications) and AI Services (AI Resume Intelligence, AI Interview Engine powered by xAI Grok).',
  },
  servers: [{ url: 'http://localhost:5000', description: 'Local API Gateway' }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/health': {
      get: { summary: 'Gateway health & service registry status', security: [], responses: { 200: { description: 'Healthy' } } },
    },
    '/api/v1/auth/register': {
      post: { summary: 'Register recruiter/admin user', security: [], responses: { 201: { description: 'Registered' } } },
    },
    '/api/v1/auth/login': {
      post: { summary: 'Login and obtain JWT access + refresh tokens', security: [], responses: { 200: { description: 'Authenticated' } } },
    },
    '/api/v1/companies': {
      post: { summary: 'Create company tenant profile', responses: { 201: { description: 'Company created' } } },
    },
    '/api/v1/jobs': {
      get: { summary: 'List company jobs', responses: { 200: { description: 'Job list' } } },
      post: { summary: 'Create job', responses: { 201: { description: 'Job created' } } },
    },
    '/api/v1/candidates/resumes/upload': {
      post: { summary: 'Upload multiple PDF/DOCX resumes and trigger AI screening queue', responses: { 202: { description: 'Queued' } } },
    },
    '/api/v1/ai/resumes/jobs/{jobId}/matches': {
      get: { summary: 'Get AI-ranked candidate matches for a job', responses: { 200: { description: 'Ranked matches' } } },
    },
    '/api/v1/ai/resumes/candidates/{candidateId}/ask': {
      post: { summary: 'RAG Q&A grounded in candidate resume vectors', responses: { 200: { description: 'Grounded answer' } } },
    },
    '/api/v1/ai/interviews/generate-questions': {
      post: { summary: 'Generate tailored technical/behavioral/HR questions via Grok', responses: { 200: { description: 'Questions' } } },
    },
    '/api/v1/analytics/overview': {
      get: { summary: 'Dashboard recruitment KPIs', responses: { 200: { description: 'Metrics' } } },
    },
    '/api/v1/notifications': {
      get: { summary: 'List in-app notifications', responses: { 200: { description: 'Notifications' } } },
    },
  },
  'x-service-registry': SERVICE_REGISTRY.map((s) => ({ key: s.key, prefix: s.prefix, layer: s.layer })),
};

export function mountSwagger(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));
  app.get('/api-docs.json', (_req, res) => res.json(openApiSpec));
}
