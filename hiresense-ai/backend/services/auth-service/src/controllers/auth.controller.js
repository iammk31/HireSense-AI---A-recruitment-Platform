import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as authService from '../services/auth.service.js';

export const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body, {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  return ApiResponse.created(res, result, 'Registration successful');
});

export const login = asyncHandler(async (req, res) => {
  const result = await authService.loginUser(req.body, {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  return ApiResponse.success(res, result, 'Login successful');
});

export const refresh = asyncHandler(async (req, res) => {
  const result = await authService.refreshAuthTokens(req.body.refreshToken, {
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
  });
  return ApiResponse.success(res, result, 'Token refreshed');
});

export const logout = asyncHandler(async (req, res) => {
  await authService.logoutUser(req.body?.refreshToken, req.authContext?.userId);
  return ApiResponse.success(res, null, 'Logged out successfully');
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const result = await authService.requestPasswordReset(req.body.email);
  return ApiResponse.success(res, result, 'If an account exists, a password reset link has been sent');
});

export const resetPassword = asyncHandler(async (req, res) => {
  const result = await authService.resetPassword(req.body);
  return ApiResponse.success(res, result, 'Password has been reset');
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getUserProfile(req.authContext.userId);
  return ApiResponse.success(res, user);
});

export const updateMe = asyncHandler(async (req, res) => {
  const user = await authService.updateUserProfile(req.authContext.userId, req.body);
  return ApiResponse.success(res, user, 'Profile updated');
});

export const assignCompany = asyncHandler(async (req, res) => {
  const result = await authService.assignCompanyToUser(req.params.userId, req.body);
  return ApiResponse.success(res, result, 'Company linked to user');
});

export const batchGetUsers = asyncHandler(async (req, res) => {
  const ids = Array.isArray(req.body?.userIds) ? req.body.userIds : [];
  const users = await authService.findUsersByIds(ids);
  return ApiResponse.success(res, users);
});

export const createCompanyUser = asyncHandler(async (req, res) => {
  const user = await authService.createCompanyUser(req.body);
  return ApiResponse.created(res, user, 'HR team user created');
});
