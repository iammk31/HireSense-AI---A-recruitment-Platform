import { Router } from 'express';
import { validateRequest } from '@hiresense/backend-shared';
import * as resumeAiController from '../controllers/resumeAi.controller.js';
import { ragAskSchema, ragContextInternalSchema, generateJdInternalSchema } from '../validators/resumeAi.validator.js';

const router = Router();

router.get('/jobs/:jobId/status', resumeAiController.getJobProcessingStatus);
router.get('/jobs/:jobId/matches', resumeAiController.getJobMatches);
router.post('/jobs/:jobId/rematch', resumeAiController.rematchJob);

router.get('/candidates/:candidateId/analysis', resumeAiController.getCandidateAnalysis);
router.post('/candidates/:candidateId/ask', validateRequest(ragAskSchema), resumeAiController.askCandidateRag);
router.post(
  '/internal/candidates/:candidateId/rag-context',
  validateRequest(ragContextInternalSchema),
  resumeAiController.getCandidateRagContextInternal
);

router.post(
  '/internal/generate-jd',
  validateRequest(generateJdInternalSchema),
  resumeAiController.generateJdInternal
);
router.get('/internal/stats', resumeAiController.getInternalStats);

export default router;
