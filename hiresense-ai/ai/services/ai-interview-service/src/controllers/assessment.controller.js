import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as assessmentService from '../services/assessment.service.js';

export const getSupportedLanguages = asyncHandler(async (_req, res) => {
  const languages = assessmentService.listSupportedLanguages();
  return ApiResponse.success(res, languages);
});

export const runCompiler = asyncHandler(async (req, res) => {
  const result = await assessmentService.runCompiler(req.body);
  return ApiResponse.success(res, result);
});

export const generateAssessment = asyncHandler(async (req, res) => {
  const data = await assessmentService.generateAssessmentQuestions(
    req.authContext.companyId,
    req.body,
    req.correlationId
  );
  return ApiResponse.success(res, data, 'AI assessment questions generated');
});

export const createAssessment = asyncHandler(async (req, res) => {
  const data = await assessmentService.createAssessment(
    req.authContext.companyId,
    req.authContext.userId,
    req.body,
    req.correlationId
  );
  return ApiResponse.created(res, data, 'Assessment assigned to candidate');
});

export const listAssessments = asyncHandler(async (req, res) => {
  const result = await assessmentService.listAssessments(
    req.authContext.companyId,
    req.query,
    req.correlationId
  );
  return ApiResponse.success(res, result.items, 'Assessments retrieved', 200, result.meta);
});

export const getAssessment = asyncHandler(async (req, res) => {
  const data = await assessmentService.getAssessmentDetail(
    req.authContext.companyId,
    req.params.assessmentId,
    req.correlationId
  );
  return ApiResponse.success(res, data);
});

export const listPortalAssessments = asyncHandler(async (req, res) => {
  const items = await assessmentService.listPortalAssessments(
    req.authContext.userId,
    req.authContext.email,
    req.correlationId
  );
  return ApiResponse.success(res, items);
});

export const getPortalAssessment = asyncHandler(async (req, res) => {
  const data = await assessmentService.getPortalAssessmentDetail(
    req.authContext.userId,
    req.authContext.email,
    req.params.assessmentId,
    req.correlationId
  );
  return ApiResponse.success(res, data);
});

export const startPortalAssessment = asyncHandler(async (req, res) => {
  const data = await assessmentService.startPortalAssessment(
    req.authContext.userId,
    req.authContext.email,
    req.params.assessmentId
  );
  return ApiResponse.success(res, data, 'Assessment started');
});

export const submitPortalAssessment = asyncHandler(async (req, res) => {
  const data = await assessmentService.submitPortalAssessment(
    req.authContext.userId,
    req.authContext.email,
    req.params.assessmentId,
    req.body
  );
  return ApiResponse.success(res, data, 'Assessment submitted and evaluated');
});
