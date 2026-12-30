import jwt from 'jsonwebtoken';
import { ApiError } from '@hiresense/backend-shared';
import { env } from '../config/env.js';

const PUBLIC_PATHS = [
  /^\/api\/v1\/auth\/(register|login|refresh|forgot-password|reset-password)$/,
  /^\/api\/v1\/companies\/invitations\/[^/]+\/preview$/,
  /^\/api\/v1\/jobs\/portal(\/[^/]+)?$/,
  /^\/api\/v1\/ai\/interviews\/compiler\/languages$/,
  /^\/health$/,
  /^\/api-docs/,
];

const CANDIDATE_ALLOWED_PREFIXES = [
  '/api/v1/auth/',
  '/api/v1/companies/sidebar-config',
  '/api/v1/jobs/portal',
  '/api/v1/candidates/portal',
  '/api/v1/ai/interviews/portal',
  '/api/v1/ai/interviews/compiler',
  '/api/v1/ai/interviews/video-rooms/join/',
  '/api/v1/notifications',
];

const ADMIN_ROLES = ['SUPER_ADMIN', 'COMPANY_ADMIN'];
const ADMIN_READONLY_PREFIXES = [
  '/api/v1/jobs',
  '/api/v1/candidates',
  '/api/v1/ai/resumes',
  '/api/v1/ai/interviews',
];

export function isPublicRoute(path) {
  return PUBLIC_PATHS.some((regex) => regex.test(path));
}

export function jwtAuthMiddleware(req, _res, next) {
  if (isPublicRoute(req.path)) {
    return next();
  }

  const authHeader = req.headers.authorization;
  let token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

  // Allow query ?token= strictly for HTML5 <video> / <a download> media stream endpoints
  if (!token && req.query?.token && /\/(recordings\/[^/]+|recording)\/stream$/.test(req.path)) {
    token = String(req.query.token).trim();
  }

  if (!token) {
    return next(new ApiError(401, 'Authentication token required', 'UNAUTHORIZED'));
  }

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
    req.user = {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
      companyId: payload.companyId || null,
    };

    if (
      req.user.role === 'CANDIDATE' &&
      !CANDIDATE_ALLOWED_PREFIXES.some((prefix) => req.path.startsWith(prefix))
    ) {
      return next(new ApiError(403, 'Candidates cannot access recruiter workspace resources', 'FORBIDDEN'));
    }

    if (
      ADMIN_ROLES.includes(req.user.role) &&
      req.method !== 'GET' &&
      ADMIN_READONLY_PREFIXES.some((prefix) => req.path.startsWith(prefix))
    ) {
      return next(
        new ApiError(
          403,
          'Admins have oversight-only access here and cannot create or modify JDs, screenings, assessments, or interviews. Use an HR Recruiter account.',
          'ADMIN_READONLY_FORBIDDEN'
        )
      );
    }

    const isAdminOnlyCompanyMutation =
      req.method !== 'GET' &&
      (req.path.startsWith('/api/v1/companies/members') ||
        (req.path.startsWith('/api/v1/companies/invitations') && !req.path.endsWith('/accept')) ||
        req.path === '/api/v1/companies/settings' ||
        req.path === '/api/v1/companies/sidebar-config');
    if (isAdminOnlyCompanyMutation && !ADMIN_ROLES.includes(req.user.role)) {
      return next(
        new ApiError(403, 'Only Company Admins can manage HR team accounts and settings', 'FORBIDDEN')
      );
    }

    if (req.path.startsWith('/api/v1/analytics/admin-summary') && !ADMIN_ROLES.includes(req.user.role)) {
      return next(new ApiError(403, 'Only Company Admins can access Admin Summary', 'FORBIDDEN'));
    }

    return next();
  } catch (err) {
    const message = err.name === 'TokenExpiredError' ? 'Access token expired' : 'Invalid access token';
    return next(new ApiError(401, message, 'INVALID_TOKEN'));
  }
}

export function requireRoles(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new ApiError(401, 'Authentication required', 'UNAUTHORIZED'));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, 'Insufficient permissions for this action', 'FORBIDDEN'));
    }
    return next();
  };
}
