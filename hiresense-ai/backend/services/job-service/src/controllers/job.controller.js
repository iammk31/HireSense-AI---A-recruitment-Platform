import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as jobService from '../services/job.service.js';

export const createJob = asyncHandler(async (req, res) => {
  const job = await jobService.createJob(
    req.authContext.companyId,
    req.authContext.userId,
    req.body,
    req.correlationId
  );
  return ApiResponse.created(res, job, 'Job created successfully');
});

export const listJobs = asyncHandler(async (req, res) => {
  const result = await jobService.listJobs(req.authContext.companyId, req.query);
  return ApiResponse.success(res, result.items, 'Jobs retrieved', 200, result.meta);
});

export const getJob = asyncHandler(async (req, res) => {
  const job = await jobService.getJobById(req.authContext.companyId, req.params.jobId);
  return ApiResponse.success(res, job);
});

export const updateJob = asyncHandler(async (req, res) => {
  const job = await jobService.updateJob(
    req.authContext.companyId,
    req.params.jobId,
    req.body,
    req.correlationId
  );
  return ApiResponse.success(res, job, 'Job updated successfully');
});

export const updateJobStatus = asyncHandler(async (req, res) => {
  const job = await jobService.updateJobStatus(
    req.authContext.companyId,
    req.params.jobId,
    req.body.status,
    req.correlationId
  );
  return ApiResponse.success(res, job, 'Job status updated');
});

export const deleteJob = asyncHandler(async (req, res) => {
  const result = await jobService.deleteJob(req.authContext.companyId, req.params.jobId);
  return ApiResponse.success(res, result, 'Job deleted');
});

export const generateAiJd = asyncHandler(async (req, res) => {
  const draft = await jobService.generateAiJobDescription(req.body, req.correlationId);
  return ApiResponse.success(res, draft, 'AI Job Description generated');
});

export const getInternalJob = asyncHandler(async (req, res) => {
  const job = await jobService.getJobById(req.authContext.companyId, req.params.jobId);
  return ApiResponse.success(res, job);
});

export const incrementApplicants = asyncHandler(async (req, res) => {
  const updated = await jobService.incrementApplicantsCount(req.params.jobId, req.body?.delta || 1);
  return ApiResponse.success(res, updated);
});

export const getInternalStats = asyncHandler(async (req, res) => {
  const companyId = req.query.companyId || req.authContext.companyId;
  const stats = await jobService.getJobStatsForCompany(companyId);
  return ApiResponse.success(res, stats);
});

export const listPortalJobs = asyncHandler(async (req, res) => {
  const result = await jobService.listPortalJobs(req.query, req.correlationId);
  return ApiResponse.success(res, result.items, 'Published jobs retrieved', 200, result.meta);
});

export const getPortalJob = asyncHandler(async (req, res) => {
  const job = await jobService.getPortalJobById(req.params.jobId, req.correlationId);
  return ApiResponse.success(res, job);
});

export const batchGetInternalJobs = asyncHandler(async (req, res) => {
  const jobIds = Array.isArray(req.body?.jobIds) ? req.body.jobIds : [];
  const jobs = await jobService.findJobsByIds(jobIds, req.correlationId);
  return ApiResponse.success(res, jobs);
});
