import { Router } from 'express';
import { validateRequest } from '@hiresense/backend-shared';
import * as jobController from '../controllers/job.controller.js';
import {
  createJobSchema,
  updateJobSchema,
  updateJobStatusSchema,
  aiGenerateJdSchema,
} from '../validators/job.validator.js';

const router = Router();

router.post('/ai-generate-description', validateRequest(aiGenerateJdSchema), jobController.generateAiJd);
router.get('/portal', jobController.listPortalJobs);
router.get('/portal/:jobId', jobController.getPortalJob);
router.get('/', jobController.listJobs);
router.post('/', validateRequest(createJobSchema), jobController.createJob);
router.get('/:jobId', jobController.getJob);
router.patch('/:jobId', validateRequest(updateJobSchema), jobController.updateJob);
router.patch('/:jobId/status', validateRequest(updateJobStatusSchema), jobController.updateJobStatus);
router.delete('/:jobId', jobController.deleteJob);

// Internal endpoints for AI services & Analytics
router.get('/internal/stats', jobController.getInternalStats);
router.post('/internal/batch', jobController.batchGetInternalJobs);
router.get('/internal/:jobId', jobController.getInternalJob);
router.post('/internal/:jobId/increment-applicants', jobController.incrementApplicants);

export default router;
