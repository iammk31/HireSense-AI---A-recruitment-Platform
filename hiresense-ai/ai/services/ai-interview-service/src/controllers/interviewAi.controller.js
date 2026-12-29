import multer from 'multer';
import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as interviewService from '../services/interviewAi.service.js';

const recordingUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 200 * 1024 * 1024, // 200 MB max AI video interview recording
  },
});

export const uploadRecordingMiddleware = recordingUpload.single('recording');

export const generateQuestions = asyncHandler(async (req, res) => {
  const result = await interviewService.generateInterviewQuestions(
    req.authContext.companyId,
    req.body,
    req.correlationId
  );
  return ApiResponse.success(res, result, 'Interview questions generated');
});

export const createInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.createInterview(
    req.authContext.companyId,
    req.authContext.userId,
    req.body,
    req.correlationId
  );
  return ApiResponse.created(res, interview, 'Interview created');
});

export const listInterviews = asyncHandler(async (req, res) => {
  const result = await interviewService.listInterviews(
    req.authContext.companyId,
    req.query,
    req.correlationId
  );
  return ApiResponse.success(res, result.items, 'Interviews retrieved', 200, result.meta);
});

export const getInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.getInterviewDetail(
    req.authContext.companyId,
    req.params.interviewId,
    req.correlationId
  );
  return ApiResponse.success(res, interview);
});

export const submitAnswers = asyncHandler(async (req, res) => {
  const answers = await interviewService.submitAnswers(
    req.authContext.companyId,
    req.params.interviewId,
    req.authContext.userId,
    req.body.answers
  );
  return ApiResponse.success(res, answers, 'Candidate answers recorded');
});

export const evaluateInterview = asyncHandler(async (req, res) => {
  const evaluation = await interviewService.evaluateInterview(
    req.authContext.companyId,
    req.params.interviewId,
    req.correlationId
  );
  return ApiResponse.success(res, evaluation, 'AI interview evaluation completed');
});

export const getReport = asyncHandler(async (req, res) => {
  const report = await interviewService.getInterviewReport(
    req.authContext.companyId,
    req.params.interviewId
  );
  return ApiResponse.success(res, report);
});

export const downloadReport = asyncHandler(async (req, res) => {
  const pdfBuffer = await interviewService.generateReportPdfBuffer(
    req.authContext.companyId,
    req.params.interviewId
  );
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="interview-report-${req.params.interviewId}.pdf"`
  );
  return res.send(pdfBuffer);
});

export const getInternalStats = asyncHandler(async (req, res) => {
  const companyId = req.query.companyId || req.authContext.companyId;
  const stats = await interviewService.getInternalStats(companyId);
  return ApiResponse.success(res, stats);
});

export const listPortalInterviews = asyncHandler(async (req, res) => {
  const items = await interviewService.listPortalInterviews(
    req.authContext.userId,
    req.authContext.email,
    req.correlationId
  );
  return ApiResponse.success(res, items);
});

export const getPortalInterview = asyncHandler(async (req, res) => {
  const data = await interviewService.getPortalInterviewDetail(
    req.authContext.userId,
    req.authContext.email,
    req.params.interviewId,
    req.correlationId
  );
  return ApiResponse.success(res, data);
});

export const startPortalInterview = asyncHandler(async (req, res) => {
  const data = await interviewService.startPortalBotInterview(
    req.authContext.userId,
    req.authContext.email,
    req.params.interviewId,
    req.correlationId
  );
  return ApiResponse.success(res, data, 'AI Bot interview started');
});

export const submitPortalBotTurn = asyncHandler(async (req, res) => {
  const data = await interviewService.submitBotTurn(
    req.authContext.userId,
    req.authContext.email,
    req.params.interviewId,
    req.body,
    req.correlationId
  );
  return ApiResponse.success(res, data, 'Turn recorded');
});

export const completePortalInterview = asyncHandler(async (req, res) => {
  const data = await interviewService.completeAndEvaluateBotInterview(
    req.authContext.userId,
    req.authContext.email,
    req.params.interviewId,
    req.correlationId
  );
  return ApiResponse.success(res, data, 'AI Bot interview completed and evaluated');
});

export const recordProctoringEvent = asyncHandler(async (req, res) => {
  const data = await interviewService.recordPortalProctoringEvent(
    req.authContext.userId,
    req.authContext.email,
    req.params.interviewId,
    req.body
  );
  return ApiResponse.success(res, data, 'Proctoring event logged');
});

export const abandonPortalInterview = asyncHandler(async (req, res) => {
  const data = await interviewService.abandonPortalInterview(
    req.authContext.userId,
    req.authContext.email,
    req.params.interviewId,
    req.body
  );
  return ApiResponse.success(res, data, 'AI interview marked abandoned');
});

export const uploadPortalRecording = asyncHandler(async (req, res) => {
  const data = await interviewService.uploadPortalInterviewRecording(
    req.authContext.userId,
    req.authContext.email,
    req.params.interviewId,
    req.file,
    req.body
  );
  return ApiResponse.created(res, data, 'AI video interview recording saved');
});

export const streamRecording = asyncHandler(async (req, res) => {
  return interviewService.streamInterviewRecording(
    req.authContext.companyId,
    req.params.interviewId,
    res
  );
});
