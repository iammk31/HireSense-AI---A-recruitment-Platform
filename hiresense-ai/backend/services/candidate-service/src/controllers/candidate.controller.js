import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as candidateService from '../services/candidate.service.js';
import { verifyMagicBytes } from '../middleware/upload.middleware.js';

function sendResumeAttachment(res, file) {
  const safeName = String(file.fileName || 'resume.pdf').replace(/["\r\n\\]/g, '_');
  res.setHeader('Content-Type', file.mimeType || 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
  return res.send(file.buffer);
}

export const listCandidates = asyncHandler(async (req, res) => {
  const result = await candidateService.listCandidates(req.authContext.companyId, req.query);
  return ApiResponse.success(res, result.items, 'Candidates retrieved', 200, result.meta);
});

export const getCandidate = asyncHandler(async (req, res) => {
  const candidate = await candidateService.getCandidateDetail(
    req.authContext.companyId,
    req.params.candidateId
  );
  return ApiResponse.success(res, candidate);
});

export const updateCandidate = asyncHandler(async (req, res) => {
  const candidate = await candidateService.updateCandidate(
    req.authContext.companyId,
    req.params.candidateId,
    req.body
  );
  return ApiResponse.success(res, candidate, 'Candidate updated');
});

export const deleteCandidate = asyncHandler(async (req, res) => {
  const result = await candidateService.softDeleteCandidate(
    req.authContext.companyId,
    req.params.candidateId,
    req.authContext.userId
  );
  return ApiResponse.success(res, result, 'Candidate removed');
});

export const uploadResumes = asyncHandler(async (req, res) => {
  await verifyMagicBytes(req.files || []);
  const result = await candidateService.uploadAndQueueResumes({
    companyId: req.authContext.companyId,
    userId: req.authContext.userId,
    jobId: req.body.jobId,
    files: req.files,
    correlationId: req.correlationId,
  });
  return ApiResponse.success(res, result, 'Resumes uploaded and queued for AI screening', 202);
});

export const downloadResume = asyncHandler(async (req, res) => {
  const file = await candidateService.getResumeDownload(
    req.authContext.companyId,
    req.params.candidateId,
    req.params.resumeId
  );
  return sendResumeAttachment(res, file);
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const updated = await candidateService.updateApplicationStatus(
    req.authContext.companyId,
    req.params.applicationId,
    req.authContext.userId,
    req.body,
    req.correlationId
  );
  return ApiResponse.success(res, updated, 'Application status updated');
});

export const getActivity = asyncHandler(async (req, res) => {
  const activity = await candidateService.getCandidateActivity(
    req.authContext.companyId,
    req.params.candidateId
  );
  return ApiResponse.success(res, activity);
});

export const syncParsedResume = asyncHandler(async (req, res) => {
  const result = await candidateService.syncParsedResumeFromAi(req.params.resumeId, req.body);
  return ApiResponse.success(res, result);
});

export const getInternalStats = asyncHandler(async (req, res) => {
  const companyId = req.query.companyId || req.authContext.companyId;
  const stats = await candidateService.getInternalStats(companyId);
  return ApiResponse.success(res, stats);
});

export const getInternalCandidate = asyncHandler(async (req, res) => {
  const candidate = await candidateService.getInternalCandidate(req.params.candidateId);
  return ApiResponse.success(res, candidate);
});

export const streamInternalResumeFile = asyncHandler(async (req, res) => {
  const file = await candidateService.getInternalResumeFile(req.params.resumeId);
  res.setHeader('content-type', file.mimeType);
  return res.send(file.buffer);
});

export const streamInternalPortalResumeFile = asyncHandler(async (req, res) => {
  const file = await candidateService.getInternalPortalResumeFile(req.params.userId);
  res.setHeader('content-type', file.mimeType);
  return res.send(file.buffer);
});

export const syncParsedPortalProfile = asyncHandler(async (req, res) => {
  const result = await candidateService.syncParsedPortalProfile(req.params.userId, req.body);
  return ApiResponse.success(res, result);
});

export const getPortalProfile = asyncHandler(async (req, res) => {
  const profile = await candidateService.getPortalProfile(req.authContext.userId, req.authContext.email);
  return ApiResponse.success(res, profile);
});

export const updatePortalProfile = asyncHandler(async (req, res) => {
  const profile = await candidateService.updatePortalProfile(
    req.authContext.userId,
    req.authContext.email,
    req.body
  );
  return ApiResponse.success(res, profile, 'Profile updated');
});

export const uploadPortalResume = asyncHandler(async (req, res) => {
  if (req.file) {
    await verifyMagicBytes([req.file]);
  }
  const profile = await candidateService.uploadPortalResume({
    userId: req.authContext.userId,
    email: req.authContext.email,
    file: req.file,
    correlationId: req.correlationId,
  });
  return ApiResponse.success(res, profile, 'Resume uploaded and queued for OCR extraction', 202);
});

export const downloadPortalResume = asyncHandler(async (req, res) => {
  const file = await candidateService.getPortalResumeDownload(req.authContext.userId);
  return sendResumeAttachment(res, file);
});

export const listPortalApplications = asyncHandler(async (req, res) => {
  const apps = await candidateService.listPortalApplications(
    req.authContext.userId,
    req.authContext.email,
    req.correlationId
  );
  return ApiResponse.success(res, apps);
});

export const applyToJob = asyncHandler(async (req, res) => {
  if (req.file) {
    await verifyMagicBytes([req.file]);
  }
  const application = await candidateService.applyToJob({
    userId: req.authContext.userId,
    email: req.authContext.email,
    jobId: req.params.jobId,
    file: req.file,
    correlationId: req.correlationId,
  });
  return ApiResponse.created(res, application, 'Application submitted successfully');
});
