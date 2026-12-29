export const ROLES = Object.freeze({
  SUPER_ADMIN: 'SUPER_ADMIN',
  COMPANY_ADMIN: 'COMPANY_ADMIN',
  RECRUITER: 'RECRUITER',
  INTERVIEWER: 'INTERVIEWER',
  CANDIDATE: 'CANDIDATE',
});

export const STAFF_ROLES = [
  ROLES.SUPER_ADMIN,
  ROLES.COMPANY_ADMIN,
  ROLES.RECRUITER,
  ROLES.INTERVIEWER,
];

export const ADMIN_ROLES = [ROLES.SUPER_ADMIN, ROLES.COMPANY_ADMIN];
export const HR_OPERATIONAL_ROLES = [ROLES.RECRUITER, ROLES.INTERVIEWER];

export const isCandidateRole = (role) => role === ROLES.CANDIDATE;
export const isStaffRole = (role) => STAFF_ROLES.includes(role);
export const isAdminRole = (role) => ADMIN_ROLES.includes(role);
export const isHrOperationalRole = (role) => HR_OPERATIONAL_ROLES.includes(role);

export const JOB_STATUSES = Object.freeze({
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  ON_HOLD: 'ON_HOLD',
  CLOSED: 'CLOSED',
});

export const APPLICATION_STATUSES = Object.freeze({
  APPLIED: 'APPLIED',
  SCREENING: 'SCREENING',
  SHORTLISTED: 'SHORTLISTED',
  INTERVIEWING: 'INTERVIEWING',
  OFFER: 'OFFER',
  REJECTED: 'REJECTED',
  HIRED: 'HIRED',
});
