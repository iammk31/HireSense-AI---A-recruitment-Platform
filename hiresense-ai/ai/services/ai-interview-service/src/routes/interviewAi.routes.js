import { Router } from 'express';
import { validateRequest } from '@hiresense/backend-shared';
import * as interviewController from '../controllers/interviewAi.controller.js';
import * as assessmentController from '../controllers/assessment.controller.js';
import * as videoRoomController from '../controllers/videoRoom.controller.js';
import {
  generateQuestionsSchema,
  createInterviewSchema,
  submitAnswersSchema,
  botTurnSchema,
  proctoringEventSchema,
  abandonInterviewSchema,
} from '../validators/interviewAi.validator.js';
import {
  generateAssessmentSchema,
  createAssessmentSchema,
  runCompilerSchema,
  submitAssessmentSchema,
} from '../validators/assessment.validator.js';
import {
  createVideoRoomSchema,
  updateVideoRoomEmailsSchema,
  updateVideoRoomStatusSchema,
  sendVideoInvitesSchema,
} from '../validators/videoRoom.validator.js';

const router = Router();

// Video Interview Rooms, Email Invites & Video/Voice Recordings
router.post('/internal/video-rooms/:roomCode/authorize', videoRoomController.authorizeInternal);
router.get('/video-rooms/join/:roomCode', videoRoomController.joinRoomInfo);
router.post(
  '/video-rooms/join/:roomCode/recordings',
  videoRoomController.uploadRecordingMiddleware,
  videoRoomController.uploadRecording
);
router.post('/video-rooms', validateRequest(createVideoRoomSchema), videoRoomController.createRoom);
router.get('/video-rooms', videoRoomController.listRooms);
router.get('/video-rooms/:roomId', videoRoomController.getRoom);
router.patch('/video-rooms/:roomId/emails', validateRequest(updateVideoRoomEmailsSchema), videoRoomController.updateEmails);
router.patch('/video-rooms/:roomId/status', validateRequest(updateVideoRoomStatusSchema), videoRoomController.updateStatus);
router.post('/video-rooms/:roomId/invites', validateRequest(sendVideoInvitesSchema), videoRoomController.sendInvites);
router.get('/video-rooms/:roomId/recordings/:recordingId/stream', videoRoomController.streamRecording);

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

// Candidate Portal AI Bot Interview Routes
router.get('/portal/interviews', interviewController.listPortalInterviews);
router.get('/portal/interviews/:interviewId', interviewController.getPortalInterview);
router.post('/portal/interviews/:interviewId/start', interviewController.startPortalInterview);
router.post(
  '/portal/interviews/:interviewId/turn',
  validateRequest(botTurnSchema),
  interviewController.submitPortalBotTurn
);
router.post('/portal/interviews/:interviewId/complete', interviewController.completePortalInterview);
router.post(
  '/portal/interviews/:interviewId/proctoring-event',
  validateRequest(proctoringEventSchema),
  interviewController.recordProctoringEvent
);
router.post(
  '/portal/interviews/:interviewId/abandon',
  validateRequest(abandonInterviewSchema),
  interviewController.abandonPortalInterview
);
router.post(
  '/portal/interviews/:interviewId/recording',
  interviewController.uploadRecordingMiddleware,
  interviewController.uploadPortalRecording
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
router.get('/:interviewId/recording/stream', interviewController.streamRecording);

export default router;
