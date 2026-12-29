import { DOMAIN_EVENTS, EVENT_CHANNELS, createRedisClient } from '@hiresense/backend-shared';
import { env } from '../config/env.js';
import { createNotification, sendEmail } from '../services/notification.service.js';

export function startDomainEventSubscriber(io, logger) {
  if (env.NODE_ENV === 'test') return null;

  const sub = createRedisClient(env.REDIS_URL);
  sub.subscribe(EVENT_CHANNELS.DOMAIN_EVENTS, (err) => {
    if (err) logger?.error({ err }, 'Failed to subscribe to domain events');
    else logger?.info('Subscribed to HireSense domain events');
  });

  sub.on('message', async (_channel, rawMessage) => {
    try {
      const { eventType, payload } = JSON.parse(rawMessage);
      if (!payload?.companyId) return;

      if (eventType === DOMAIN_EVENTS.RESUME_PROCESSED) {
        const notif = await createNotification({
          companyId: payload.companyId,
          userId: payload.uploadedByUserId || null,
          type: 'RESUME_PROCESSED',
          title: 'Resume Screening Completed',
          message: `${payload.candidateName || 'Candidate'} scored ${Math.round(payload.overallScore || 0)}% match.`,
          metadata: payload,
        });
        io.to(`company:${payload.companyId}`).emit('notification:new', notif);
        io.to(`company:${payload.companyId}`).emit('resume:completed', payload);
      } else if (eventType === DOMAIN_EVENTS.INTERVIEW_EVALUATED) {
        const notif = await createNotification({
          companyId: payload.companyId,
          type: 'INTERVIEW_EVALUATED',
          title: 'AI Interview Evaluation Ready',
          message: `Interview evaluation completed with average score ${payload.averageScore}/10.`,
          metadata: payload,
        });
        io.to(`company:${payload.companyId}`).emit('notification:new', notif);
        io.to(`company:${payload.companyId}`).emit('interview:evaluated', payload);
      } else if (eventType === DOMAIN_EVENTS.CANDIDATE_STATUS_CHANGED) {
        const notif = await createNotification({
          companyId: payload.companyId,
          type: 'CANDIDATE_STATUS_CHANGED',
          title: 'Candidate Pipeline Updated',
          message: `${payload.candidateName || 'Candidate'} moved to ${payload.toStatus}.`,
          metadata: payload,
        });
        io.to(`company:${payload.companyId}`).emit('notification:new', notif);
      } else if (eventType === DOMAIN_EVENTS.TEAM_INVITATION_CREATED) {
        await sendEmail({
          companyId: payload.companyId,
          to: payload.email,
          subject: `You're invited to join ${payload.companyName} on HireSense AI`,
          templateName: 'team_invitation',
          html: `<p>You have been invited as <b>${payload.role}</b>. Accept here: <a href="${payload.inviteUrl}">${payload.inviteUrl}</a></p>`,
        });
      }
    } catch (err) {
      logger?.error({ err }, 'Error handling domain event');
    }
  });

  return sub;
}
