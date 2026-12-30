import { APP_ROUTES } from './routes.js';

export const HR_MASTER_ITEMS = [
  {
    key: 'DASHBOARD',
    label: 'Dashboard',
    to: APP_ROUTES.DASHBOARD,
    description: 'HR Command Center KPIs, funnel & quick hiring actions',
  },
  {
    key: 'JOBS',
    label: 'Jobs (JDs)',
    to: APP_ROUTES.JOBS,
    description: 'Create, edit, publish & manage Job Descriptions',
  },
  {
    key: 'CANDIDATES',
    label: 'Candidates',
    to: APP_ROUTES.CANDIDATES,
    description: 'Candidate pipeline, stage updates & resume profiles',
  },
  {
    key: 'RESUME_SCREENING',
    label: 'Resume Screening',
    to: APP_ROUTES.RESUME_SCREENING,
    description: 'Upload resumes, run OCR extraction & AI JD matching',
  },
  {
    key: 'ASSESSMENTS',
    label: 'Assessments',
    to: APP_ROUTES.ASSESSMENTS,
    description: 'Generate AI MCQ & coding tests with 12 live compilers',
  },
  {
    key: 'VIDEO_INTERVIEWS',
    label: 'Video Interviews',
    to: APP_ROUTES.VIDEO_INTERVIEWS,
    description: 'Host multi-party WebRTC video interview rooms & recordings',
  },
  {
    key: 'AI_INTERVIEWS',
    label: 'AI Interviews',
    to: APP_ROUTES.AI_INTERVIEWS,
    description: 'Assign proctored AI Bot Video Interviews & download PDF reports',
  },
  {
    key: 'ANALYTICS',
    label: 'Analytics',
    to: APP_ROUTES.ANALYTICS,
    description: 'Recruitment pipeline analytics & AI telemetry charts',
  },
];

export const CANDIDATE_MASTER_ITEMS = [
  {
    key: 'OPEN_JDS',
    label: 'Open JDs',
    to: APP_ROUTES.CANDIDATE_JOBS,
    description: 'Browse & apply to published job openings',
  },
  {
    key: 'APPLIED_JDS',
    label: 'Applied JDs',
    to: APP_ROUTES.CANDIDATE_APPLICATIONS,
    description: 'Track submitted applications & hiring pipeline stage',
  },
  {
    key: 'ASSESSMENTS',
    label: 'Assessments',
    to: APP_ROUTES.CANDIDATE_TESTS,
    description: 'Complete assigned AI MCQ & live compiler coding exams',
  },
  {
    key: 'AI_INTERVIEWS',
    label: 'AI Interviews',
    to: APP_ROUTES.CANDIDATE_INTERVIEWS,
    description: 'Complete proctored AI Video Interviews with Aria',
  },
  {
    key: 'RESUME',
    label: 'Resume',
    to: APP_ROUTES.CANDIDATE_RESUME,
    description: 'Upload, inspect & replace OCR-parsed resume PDF/DOCX',
  },
  {
    key: 'PROFILE',
    label: 'Profile',
    to: APP_ROUTES.CANDIDATE_PROFILE,
    description: 'Edit personal contact info, title, experience & portfolio links',
  },
];

export const DEFAULT_SIDEBAR_CONFIG = {
  hr: HR_MASTER_ITEMS.reduce((acc, item) => ({ ...acc, [item.key]: true }), {}),
  candidate: CANDIDATE_MASTER_ITEMS.reduce((acc, item) => ({ ...acc, [item.key]: true }), {}),
};

export function isSidebarItemEnabled(config, section, key) {
  if (!config || !section || !key) return true;
  const val = config[section]?.[key];
  return val !== false;
}
