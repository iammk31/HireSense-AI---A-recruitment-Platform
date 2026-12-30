import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as companyService from '../services/company.service.js';

export const createCompany = asyncHandler(async (req, res) => {
  const result = await companyService.createCompany(req.authContext.userId, req.body, req.correlationId);
  return ApiResponse.created(res, result, 'Company created successfully');
});

export const getCurrent = asyncHandler(async (req, res) => {
  const company = await companyService.getCurrentCompany(req.authContext.companyId);
  return ApiResponse.success(res, company);
});

export const updateCurrent = asyncHandler(async (req, res) => {
  const company = await companyService.updateCurrentCompany(req.authContext.companyId, req.body);
  return ApiResponse.success(res, company, 'Company updated');
});

export const listMembers = asyncHandler(async (req, res) => {
  const members = await companyService.listMembers(req.authContext.companyId, req.correlationId);
  return ApiResponse.success(res, members);
});

export const createMember = asyncHandler(async (req, res) => {
  const member = await companyService.createMemberDirectly(
    req.authContext.companyId,
    req.body,
    req.correlationId
  );
  return ApiResponse.created(res, member, 'HR member created successfully');
});

export const listInternalMembers = asyncHandler(async (req, res) => {
  const companyId = req.query.companyId || req.authContext.companyId;
  const members = await companyService.listMembers(companyId, req.correlationId);
  return ApiResponse.success(res, members);
});

export const updateMemberRole = asyncHandler(async (req, res) => {
  const member = await companyService.updateMemberRole(
    req.authContext.companyId,
    req.params.memberId,
    req.body
  );
  return ApiResponse.success(res, member, 'Member role updated');
});

export const removeMember = asyncHandler(async (req, res) => {
  const result = await companyService.removeMember(
    req.authContext.companyId,
    req.params.memberId,
    req.authContext.userId
  );
  return ApiResponse.success(res, result, 'Member removed');
});

export const createInvitation = asyncHandler(async (req, res) => {
  const invitation = await companyService.createInvitation(
    req.authContext.companyId,
    req.authContext.userId,
    req.body,
    req.correlationId
  );
  return ApiResponse.created(res, invitation, 'Invitation sent');
});

export const listInvitations = asyncHandler(async (req, res) => {
  const invitations = await companyService.listInvitations(req.authContext.companyId);
  return ApiResponse.success(res, invitations);
});

export const revokeInvitation = asyncHandler(async (req, res) => {
  const invitation = await companyService.revokeInvitation(req.authContext.companyId, req.params.id);
  return ApiResponse.success(res, invitation, 'Invitation revoked');
});

export const acceptInvitation = asyncHandler(async (req, res) => {
  const result = await companyService.acceptInvitation(
    req.params.token,
    req.authContext.userId,
    req.headers['x-user-email'] ? String(req.headers['x-user-email']) : null,
    req.correlationId
  );
  return ApiResponse.success(res, result, 'Invitation accepted');
});

export const getSettings = asyncHandler(async (req, res) => {
  const settings = await companyService.getSettings(req.authContext.companyId);
  return ApiResponse.success(res, settings);
});

export const updateSettings = asyncHandler(async (req, res) => {
  const settings = await companyService.updateSettings(req.authContext.companyId, req.body);
  return ApiResponse.success(res, settings, 'Settings saved');
});

export const batchGetCompanies = asyncHandler(async (req, res) => {
  const companyIds = Array.isArray(req.body?.companyIds) ? req.body.companyIds : [];
  const companies = await companyService.findCompaniesByIds(companyIds);
  return ApiResponse.success(res, companies);
});

export const getSidebarConfig = asyncHandler(async (req, res) => {
  const config = await companyService.getSidebarConfig(req.authContext?.companyId || null);
  return ApiResponse.success(res, config);
});

export const updateSidebarConfig = asyncHandler(async (req, res) => {
  const config = await companyService.updateSidebarConfig(req.authContext.companyId, req.body);
  return ApiResponse.success(res, config, 'Master sidebar configuration updated');
});
