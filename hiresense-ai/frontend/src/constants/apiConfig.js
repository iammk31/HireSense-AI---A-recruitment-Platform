/**
 * HireSense AI - Centralized Frontend API Configuration
 * --------------------------------------------------------------------------
 * Single source of truth for all Frontend -> API Gateway REST & Socket routes.
 * Base URL comes from frontend/.env (VITE_API_GATEWAY_URL), which maps 1:1
 * to backend/api-gateway/.env route prefixes and upstream service URLs
 * across backend/services/* and ai/services/*.
 */

export const API_BASE_URL = (
  import.meta.env?.VITE_API_GATEWAY_URL || 'http://localhost:5000/api/v1'
).replace(/\/+$/, '');

export const SOCKET_BASE_URL = (
  import.meta.env?.VITE_SOCKET_URL || 'http://localhost:5008'
).replace(/\/+$/, '');

/**
 * Service route prefixes matching backend/api-gateway/src/config/env.js
 */
export const SERVICE_PREFIXES = Object.freeze({
  AUTH: '/auth',
  COMPANY: '/companies',
  JOBS: '/jobs',
  CANDIDATES: '/candidates',
  AI_RESUME: '/ai/resumes',
  AI_INTERVIEW: '/ai/interviews',
  ANALYTICS: '/analytics',
  NOTIFICATIONS: '/notifications',
});

export const API_CONFIG = Object.freeze({
  BASE_URL: API_BASE_URL,
  SOCKET_URL: SOCKET_BASE_URL,

  AUTH: {
    REGISTER: `${SERVICE_PREFIXES.AUTH}/register`,
    LOGIN: `${SERVICE_PREFIXES.AUTH}/login`,
    REFRESH: `${SERVICE_PREFIXES.AUTH}/refresh`,
    LOGOUT: `${SERVICE_PREFIXES.AUTH}/logout`,
    FORGOT_PASSWORD: `${SERVICE_PREFIXES.AUTH}/forgot-password`,
    RESET_PASSWORD: `${SERVICE_PREFIXES.AUTH}/reset-password`,
    ME: `${SERVICE_PREFIXES.AUTH}/me`,
  },

  COMPANY: {
    CREATE: `${SERVICE_PREFIXES.COMPANY}`,
    CURRENT: `${SERVICE_PREFIXES.COMPANY}/current`,
    MEMBERS: `${SERVICE_PREFIXES.COMPANY}/members`,
    MEMBER_ROLE: (memberId) => `${SERVICE_PREFIXES.COMPANY}/members/${memberId}/role`,
    REMOVE_MEMBER: (memberId) => `${SERVICE_PREFIXES.COMPANY}/members/${memberId}`,
    INVITATIONS: `${SERVICE_PREFIXES.COMPANY}/invitations`,
    REVOKE_INVITATION: (invitationId) => `${SERVICE_PREFIXES.COMPANY}/invitations/${invitationId}`,
    ACCEPT_INVITATION: (token) => `${SERVICE_PREFIXES.COMPANY}/invitations/${token}/accept`,
    SETTINGS: `${SERVICE_PREFIXES.COMPANY}/settings`,
    SIDEBAR_CONFIG: `${SERVICE_PREFIXES.COMPANY}/sidebar-config`,
  },

  JOBS: {
    LIST: `${SERVICE_PREFIXES.JOBS}`,
    PORTAL_LIST: `${SERVICE_PREFIXES.JOBS}/portal`,
    PORTAL_DETAIL: (jobId) => `${SERVICE_PREFIXES.JOBS}/portal/${jobId}`,
    CREATE: `${SERVICE_PREFIXES.JOBS}`,
    DETAIL: (jobId) => `${SERVICE_PREFIXES.JOBS}/${jobId}`,
    UPDATE: (jobId) => `${SERVICE_PREFIXES.JOBS}/${jobId}`,
    DELETE: (jobId) => `${SERVICE_PREFIXES.JOBS}/${jobId}`,
    UPDATE_STATUS: (jobId) => `${SERVICE_PREFIXES.JOBS}/${jobId}/status`,
    AI_GENERATE_JD: `${SERVICE_PREFIXES.JOBS}/ai-generate-description`,
  },

  CANDIDATES: {
    LIST: `${SERVICE_PREFIXES.CANDIDATES}`,
    DETAIL: (candidateId) => `${SERVICE_PREFIXES.CANDIDATES}/${candidateId}`,
    UPDATE: (candidateId) => `${SERVICE_PREFIXES.CANDIDATES}/${candidateId}`,
    DELETE: (candidateId) => `${SERVICE_PREFIXES.CANDIDATES}/${candidateId}`,
    UPLOAD_RESUMES: `${SERVICE_PREFIXES.CANDIDATES}/resumes/upload`,
    DOWNLOAD_RESUME: (candidateId, resumeId) =>
      `${SERVICE_PREFIXES.CANDIDATES}/${candidateId}/resumes/${resumeId}/download`,
    UPDATE_APPLICATION_STATUS: (applicationId) =>
      `${SERVICE_PREFIXES.CANDIDATES}/applications/${applicationId}/status`,
    ACTIVITY: (candidateId) => `${SERVICE_PREFIXES.CANDIDATES}/${candidateId}/activity`,
    PORTAL_PROFILE: `${SERVICE_PREFIXES.CANDIDATES}/portal/profile`,
    PORTAL_RESUME: `${SERVICE_PREFIXES.CANDIDATES}/portal/resume`,
    PORTAL_RESUME_DOWNLOAD: `${SERVICE_PREFIXES.CANDIDATES}/portal/resume/download`,
    PORTAL_APPLICATIONS: `${SERVICE_PREFIXES.CANDIDATES}/portal/applications`,
    PORTAL_APPLY: (jobId) => `${SERVICE_PREFIXES.CANDIDATES}/portal/apply/${jobId}`,
  },

  AI_RESUME: {
    JOB_PROCESSING_STATUS: (jobId) => `${SERVICE_PREFIXES.AI_RESUME}/jobs/${jobId}/status`,
    JOB_MATCHES: (jobId) => `${SERVICE_PREFIXES.AI_RESUME}/jobs/${jobId}/matches`,
    JOB_REMATCH: (jobId) => `${SERVICE_PREFIXES.AI_RESUME}/jobs/${jobId}/rematch`,
    CANDIDATE_ANALYSIS: (candidateId) => `${SERVICE_PREFIXES.AI_RESUME}/candidates/${candidateId}/analysis`,
    CANDIDATE_RAG_ASK: (candidateId) => `${SERVICE_PREFIXES.AI_RESUME}/candidates/${candidateId}/ask`,
  },

  AI_INTERVIEW: {
    LIST: `${SERVICE_PREFIXES.AI_INTERVIEW}`,
    CREATE: `${SERVICE_PREFIXES.AI_INTERVIEW}`,
    DETAIL: (interviewId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/${interviewId}`,
    GENERATE_QUESTIONS: `${SERVICE_PREFIXES.AI_INTERVIEW}/generate-questions`,
    SUBMIT_ANSWERS: (interviewId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/${interviewId}/answers`,
    EVALUATE: (interviewId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/${interviewId}/evaluate`,
    REPORT: (interviewId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/${interviewId}/report`,
    DOWNLOAD_REPORT: (interviewId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/${interviewId}/report/download`,
    COMPILER_LANGUAGES: `${SERVICE_PREFIXES.AI_INTERVIEW}/compiler/languages`,
    COMPILER_RUN: `${SERVICE_PREFIXES.AI_INTERVIEW}/compiler/run`,
    ASSESSMENTS_LIST: `${SERVICE_PREFIXES.AI_INTERVIEW}/assessments`,
    ASSESSMENTS_GENERATE: `${SERVICE_PREFIXES.AI_INTERVIEW}/assessments/generate`,
    ASSESSMENTS_CREATE: `${SERVICE_PREFIXES.AI_INTERVIEW}/assessments`,
    ASSESSMENTS_DETAIL: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/assessments/${id}`,
    PORTAL_ASSESSMENTS: `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/assessments`,
    PORTAL_ASSESSMENT_DETAIL: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/assessments/${id}`,
    PORTAL_ASSESSMENT_START: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/assessments/${id}/start`,
    PORTAL_ASSESSMENT_SUBMIT: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/assessments/${id}/submit`,
    PORTAL_INTERVIEWS: `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/interviews`,
    PORTAL_INTERVIEW_DETAIL: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/interviews/${id}`,
    PORTAL_INTERVIEW_START: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/interviews/${id}/start`,
    PORTAL_INTERVIEW_TURN: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/interviews/${id}/turn`,
    PORTAL_INTERVIEW_COMPLETE: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/interviews/${id}/complete`,
    PORTAL_INTERVIEW_PROCTORING: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/interviews/${id}/proctoring-event`,
    PORTAL_INTERVIEW_ABANDON: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/interviews/${id}/abandon`,
    PORTAL_INTERVIEW_RECORDING: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/portal/interviews/${id}/recording`,
    INTERVIEW_RECORDING_STREAM: (id) => `${SERVICE_PREFIXES.AI_INTERVIEW}/${id}/recording/stream`,
    VIDEO_ROOMS: `${SERVICE_PREFIXES.AI_INTERVIEW}/video-rooms`,
    VIDEO_ROOM_DETAIL: (roomId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/video-rooms/${roomId}`,
    VIDEO_ROOM_EMAILS: (roomId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/video-rooms/${roomId}/emails`,
    VIDEO_ROOM_STATUS: (roomId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/video-rooms/${roomId}/status`,
    VIDEO_ROOM_INVITES: (roomId) => `${SERVICE_PREFIXES.AI_INTERVIEW}/video-rooms/${roomId}/invites`,
    VIDEO_ROOM_JOIN: (roomCode) => `${SERVICE_PREFIXES.AI_INTERVIEW}/video-rooms/join/${roomCode}`,
    VIDEO_ROOM_RECORDING_UPLOAD: (roomCode) =>
      `${SERVICE_PREFIXES.AI_INTERVIEW}/video-rooms/join/${roomCode}/recordings`,
    VIDEO_ROOM_RECORDING_STREAM: (roomId, recordingId) =>
      `${SERVICE_PREFIXES.AI_INTERVIEW}/video-rooms/${roomId}/recordings/${recordingId}/stream`,
  },

  ANALYTICS: {
    OVERVIEW: `${SERVICE_PREFIXES.ANALYTICS}/overview`,
    PIPELINE: `${SERVICE_PREFIXES.ANALYTICS}/pipeline`,
    JOBS_PERFORMANCE: `${SERVICE_PREFIXES.ANALYTICS}/jobs-performance`,
    INTERVIEWS: `${SERVICE_PREFIXES.ANALYTICS}/interviews`,
    AI_PROCESSING: `${SERVICE_PREFIXES.ANALYTICS}/ai-processing`,
    ADMIN_SUMMARY: `${SERVICE_PREFIXES.ANALYTICS}/admin-summary`,
  },

  NOTIFICATIONS: {
    LIST: `${SERVICE_PREFIXES.NOTIFICATIONS}`,
    MARK_READ: (notificationId) => `${SERVICE_PREFIXES.NOTIFICATIONS}/${notificationId}/read`,
    MARK_ALL_READ: `${SERVICE_PREFIXES.NOTIFICATIONS}/read-all`,
  },
});

export default API_CONFIG;
