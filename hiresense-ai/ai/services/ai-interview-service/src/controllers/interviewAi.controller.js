import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as interviewService from '../services/interviewAi.service.js';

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
    req.body
  );
  return ApiResponse.created(res, interview, 'Interview created');
});

export const listInterviews = asyncHandler(async (req, res) => {
  const result = await interviewService.listInterviews(req.authContext.companyId, req.query);
  return ApiResponse.success(res, result.items, 'Interviews retrieved', 200, result.meta);
});

export const getInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.getInterviewDetail(
    req.authContext.companyId,
    req.params.interviewId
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
  const markdown = await interviewService.formatReportMarkdown(
    req.authContext.companyId,
    req.params.interviewId
  );
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="interview-report-${req.params.interviewId}.md"`
  );
  return res.send(markdown);
});

export const getInternalStats = asyncHandler(async (req, res) => {
  const companyId = req.query.companyId || req.authContext.companyId;
  const stats = await interviewService.getInternalStats(companyId);
  return ApiResponse.success(res, stats);
});
