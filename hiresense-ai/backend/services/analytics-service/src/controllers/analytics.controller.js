import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as analyticsService from '../services/analytics.service.js';

export const getOverview = asyncHandler(async (req, res) => {
  const data = await analyticsService.getOverviewAnalytics(req.authContext.companyId, req.correlationId);
  return ApiResponse.success(res, data);
});

export const getPipeline = asyncHandler(async (req, res) => {
  const data = await analyticsService.getPipelineAnalytics(req.authContext.companyId, req.correlationId);
  return ApiResponse.success(res, data);
});

export const getJobsPerformance = asyncHandler(async (req, res) => {
  const data = await analyticsService.getJobsPerformance(req.authContext.companyId, req.correlationId);
  return ApiResponse.success(res, data);
});

export const getInterviews = asyncHandler(async (req, res) => {
  const data = await analyticsService.getInterviewAnalytics(req.authContext.companyId, req.correlationId);
  return ApiResponse.success(res, data);
});

export const getAiProcessing = asyncHandler(async (req, res) => {
  const data = await analyticsService.getAiProcessingAnalytics(req.authContext.companyId, req.correlationId);
  return ApiResponse.success(res, data);
});

export const getAdminSummary = asyncHandler(async (req, res) => {
  const data = await analyticsService.getAdminSummary(req.authContext.companyId, req.correlationId);
  return ApiResponse.success(res, data);
});
