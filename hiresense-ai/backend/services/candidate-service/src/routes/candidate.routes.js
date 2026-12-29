import { Router } from 'express';
import { validateRequest } from '@hiresense/backend-shared';
import * as candidateController from '../controllers/candidate.controller.js';
import { uploadResumesMiddleware, uploadSingleResumeMiddleware } from '../middleware/upload.middleware.js';
import {
  updateCandidateSchema,
  updateApplicationStatusSchema,
  updatePortalProfileSchema,
} from '../validators/candidate.validator.js';

const router = Router();

// Candidate Portal routes (must precede /:candidateId)
router.get('/portal/profile', candidateController.getPortalProfile);
router.patch('/portal/profile', validateRequest(updatePortalProfileSchema), candidateController.updatePortalProfile);
router.post('/portal/resume', uploadSingleResumeMiddleware, candidateController.uploadPortalResume);
router.get('/portal/resume/download', candidateController.downloadPortalResume);
router.get('/portal/applications', candidateController.listPortalApplications);
router.post('/portal/apply/:jobId', uploadSingleResumeMiddleware, candidateController.applyToJob);

router.get('/', candidateController.listCandidates);
router.post('/resumes/upload', uploadResumesMiddleware, candidateController.uploadResumes);
router.patch(
  '/applications/:applicationId/status',
  validateRequest(updateApplicationStatusSchema),
  candidateController.updateApplicationStatus
);

router.get('/internal/stats', candidateController.getInternalStats);
router.get('/internal/:candidateId', candidateController.getInternalCandidate);
router.get('/internal/resumes/:resumeId/file', candidateController.streamInternalResumeFile);
router.get('/internal/portal-resumes/:userId/file', candidateController.streamInternalPortalResumeFile);
router.patch('/internal/resumes/:resumeId/parsed', candidateController.syncParsedResume);
router.patch('/internal/portal-profiles/:userId/parsed', candidateController.syncParsedPortalProfile);

router.get('/:candidateId', candidateController.getCandidate);
router.patch('/:candidateId', validateRequest(updateCandidateSchema), candidateController.updateCandidate);
router.delete('/:candidateId', candidateController.deleteCandidate);
router.get('/:candidateId/resumes/:resumeId/download', candidateController.downloadResume);
router.get('/:candidateId/activity', candidateController.getActivity);

export default router;
