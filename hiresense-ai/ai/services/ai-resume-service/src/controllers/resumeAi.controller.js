import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as resumeAiService from '../services/resumeAi.service.js';

export const getJobProcessingStatus = asyncHandler(async (req, res) => {
  const data = await resumeAiService.getJobProcessingStatus(req.authContext.companyId, req.params.jobId);
  return ApiResponse.success(res, data);
});

export const getJobMatches = asyncHandler(async (req, res) => {
  const data = await resumeAiService.getJobMatches(req.authContext.companyId, req.params.jobId);
  return ApiResponse.success(res, data);
});

export const rematchJob = asyncHandler(async (req, res) => {
  const data = await resumeAiService.rematchJob(
    req.authContext.companyId,
    req.params.jobId,
    req.correlationId
  );
  return ApiResponse.success(res, data, 'Job re-matching completed');
});

export const getCandidateAnalysis = asyncHandler(async (req, res) => {
  const data = await resumeAiService.getCandidateAnalysis(
    req.authContext.companyId,
    req.params.candidateId
  );
  return ApiResponse.success(res, data);
});

export const askCandidateRag = asyncHandler(async (req, res) => {
  const data = await resumeAiService.askCandidateRag(
    req.authContext.companyId,
    req.params.candidateId,
    req.body.question
  );
  return ApiResponse.success(res, data);
});

export const getCandidateRagContextInternal = asyncHandler(async (req, res) => {
  const data = await resumeAiService.getCandidateRagContext(
    req.authContext.companyId,
    req.params.candidateId,
    req.body
  );
  return ApiResponse.success(res, data);
});

export const generateJdInternal = asyncHandler(async (req, res) => {
  const data = await resumeAiService.generateJobDescription(req.body);
  return ApiResponse.success(res, data);
});

export const getInternalStats = asyncHandler(async (req, res) => {
  const companyId = req.query.companyId || req.authContext.companyId;
  const data = await resumeAiService.getInternalStats(companyId);
  return ApiResponse.success(res, data);
});
