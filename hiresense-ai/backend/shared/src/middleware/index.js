import crypto from 'node:crypto';
import { ApiError } from '../utils/http.js';

export function correlationIdMiddleware(req, res, next) {
  const correlationId = req.headers['x-correlation-id'] || crypto.randomUUID();
  req.correlationId = String(correlationId);
  res.setHeader('x-correlation-id', req.correlationId);
  next();
}

export function verifyInternalSecret(secret) {
  return (req, _res, next) => {
    const provided = req.headers['x-internal-secret'];
    if (!provided || typeof provided !== 'string') {
      return next(new ApiError(401, 'Missing internal service authentication', 'UNAUTHORIZED_INTERNAL'));
    }
    const expectedBuf = Buffer.from(secret);
    const providedBuf = Buffer.from(provided);
    if (expectedBuf.length !== providedBuf.length || !crypto.timingSafeEqual(expectedBuf, providedBuf)) {
      return next(new ApiError(403, 'Invalid internal service secret', 'FORBIDDEN_INTERNAL'));
    }
    req.authContext = {
      userId: req.headers['x-user-id'] ? String(req.headers['x-user-id']) : null,
      companyId: req.headers['x-company-id'] ? String(req.headers['x-company-id']) : null,
      role: req.headers['x-user-role'] ? String(req.headers['x-user-role']) : null,
      email: req.headers['x-user-email'] ? String(req.headers['x-user-email']) : null,
    };
    return next();
  };
}

export function validateRequest(schemas) {
  return (req, _res, next) => {
    try {
      if (schemas.body) req.body = schemas.body.parse(req.body);
      if (schemas.query) req.query = schemas.query.parse(req.query);
      if (schemas.params) req.params = schemas.params.parse(req.params);
      return next();
    } catch (err) {
      return next(new ApiError(400, 'Request validation failed', 'VALIDATION_ERROR', err.issues || err.message));
    }
  };
}

export function createErrorHandler(logger) {
  return (err, req, res, _next) => {
    const statusCode = err.statusCode || 500;
    const code = err.code || 'INTERNAL_SERVER_ERROR';
    if (statusCode >= 500) {
      logger?.error({ err, correlationId: req.correlationId, path: req.originalUrl }, 'Unhandled server error');
    }
    res.status(statusCode).json({
      success: false,
      message: err.isOperational ? err.message : 'An unexpected error occurred',
      code,
      ...(err.details ? { details: err.details } : {}),
      correlationId: req.correlationId,
    });
  };
}
