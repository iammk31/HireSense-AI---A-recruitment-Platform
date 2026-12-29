export const QUEUE_NAMES = Object.freeze({
  RESUME_PROCESS: 'hiresense.resume.process',
  JOB_EMBED: 'hiresense.job.embed',
  INTERVIEW_EVALUATE: 'hiresense.interview.evaluate',
  NOTIFICATIONS: 'hiresense.notifications.dispatch',
  ANALYTICS: 'hiresense.analytics.ingest',
});

export const EVENT_CHANNELS = Object.freeze({
  DOMAIN_EVENTS: 'hiresense:domain:events',
});

export const DOMAIN_EVENTS = Object.freeze({
  JOB_PUBLISHED: 'job.published',
  JOB_UPDATED: 'job.updated',
  RESUME_UPLOADED: 'resume.uploaded',
  RESUME_PROCESSED: 'resume.processed',
  RESUME_FAILED: 'resume.failed',
  MATCH_GENERATED: 'match.generated',
  CANDIDATE_STATUS_CHANGED: 'candidate.status_changed',
  INTERVIEW_CREATED: 'interview.created',
  INTERVIEW_EVALUATED: 'interview.evaluated',
  TEAM_INVITATION_CREATED: 'company.invitation_created',
});
