import proxy from 'express-http-proxy';
import { SERVICE_REGISTRY } from '../config/serviceRegistry.js';
import { env } from '../config/env.js';

function decorateProxyHeaders(proxyReqOpts, srcReq) {
  proxyReqOpts.headers = proxyReqOpts.headers || {};
  proxyReqOpts.headers['x-internal-secret'] = env.INTERNAL_SERVICE_SECRET;
  proxyReqOpts.headers['x-correlation-id'] = srcReq.correlationId || '';
  if (srcReq.user) {
    proxyReqOpts.headers['x-user-id'] = srcReq.user.userId || '';
    proxyReqOpts.headers['x-company-id'] = srcReq.user.companyId || '';
    proxyReqOpts.headers['x-user-role'] = srcReq.user.role || '';
    proxyReqOpts.headers['x-user-email'] = srcReq.user.email || '';
  }
  return proxyReqOpts;
}

export function mountServiceProxies(app, logger) {
  // Multipart upload stream for WebRTC video+voice interview recordings
  app.use(
    `${env.API_PREFIX}${env.GATEWAY_AI_INTERVIEW_PREFIX}/video-rooms/join`,
    (req, res, next) => {
      if (req.method === 'POST' && req.path.endsWith('/recordings')) {
        return proxy(env.AI_INTERVIEW_SERVICE_URL, {
          parseReqBody: false,
          limit: '210mb',
          proxyReqPathResolver: (r) =>
            `${env.API_PREFIX}${env.GATEWAY_AI_INTERVIEW_PREFIX}/video-rooms/join${r.url === '/' ? '' : r.url}`,
          proxyReqOptDecorator: decorateProxyHeaders,
        })(req, res, next);
      }
      return next();
    }
  );

  for (const service of SERVICE_REGISTRY) {
    const isMultipartService = service.key === 'CANDIDATES';

    app.use(
      service.prefix,
      proxy(service.target, {
        parseReqBody: !isMultipartService,
        limit: '15mb',
        proxyReqPathResolver: (req) => {
          const downstreamPath = req.url === '/' ? '' : req.url;
          return `${service.prefix}${downstreamPath}`;
        },
        proxyReqOptDecorator: decorateProxyHeaders,
        proxyErrorHandler: (err, res, next) => {
          logger?.error(
            { err: err.message, service: service.key, target: service.target },
            'Upstream service proxy error'
          );
          if (!res.headersSent) {
            return res.status(502).json({
              success: false,
              message: `${service.key} service is temporarily unavailable`,
              code: 'UPSTREAM_UNAVAILABLE',
            });
          }
          return next(err);
        },
      })
    );
  }
}
