import { Router } from 'express';
import { validateRequest } from '@hiresense/backend-shared';
import * as interviewController from '../controllers/interviewAi.controller.js';
import * as assessmentController from '../controllers/assessment.controller.js';
import {
  generateQuestionsSchema,
  createInterviewSchema,
  submitAnswersSchema,
} from '../validators/interviewAi.validator.js';
import {
  generateAssessmentSchema,
  createAssessmentSchema,
  runCompilerSchema,
  submitAssessmentSchema,
} from '../validators/assessment.validator.js';

const router = Router();

// Multi-language Compiler & Code Execution
router.get('/compiler/languages', assessmentController.getSupportedLanguages);
router.post('/compiler/run', validateRequest(runCompilerSchema), assessmentController.runCompiler);

// HR Assessment Generation & Management (MCQ + Coding)
router.post('/assessments/generate', validateRequest(generateAssessmentSchema), assessmentController.generateAssessment);
router.get('/assessments', assessmentController.listAssessments);
router.post('/assessments', validateRequest(createAssessmentSchema), assessmentController.createAssessment);
router.get('/assessments/:assessmentId', assessmentController.getAssessment);

// Candidate Portal Assessment Routes
router.get('/portal/assessments', assessmentController.listPortalAssessments);
router.get('/portal/assessments/:assessmentId', assessmentController.getPortalAssessment);
router.post('/portal/assessments/:assessmentId/start', assessmentController.startPortalAssessment);
router.post(
  '/portal/assessments/:assessmentId/submit',
  validateRequest(submitAssessmentSchema),
  assessmentController.submitPortalAssessment
);

// Legacy / Interview Session Routes
router.post('/generate-questions', validateRequest(generateQuestionsSchema), interviewController.generateQuestions);
router.get('/internal/stats', interviewController.getInternalStats);

router.get('/', interviewController.listInterviews);
router.post('/', validateRequest(createInterviewSchema), interviewController.createInterview);
router.get('/:interviewId', interviewController.getInterview);
router.post('/:interviewId/answers', validateRequest(submitAnswersSchema), interviewController.submitAnswers);
router.post('/:interviewId/evaluate', interviewController.evaluateInterview);
router.get('/:interviewId/report', interviewController.getReport);
router.get('/:interviewId/report/download', interviewController.downloadReport);

export default router;
