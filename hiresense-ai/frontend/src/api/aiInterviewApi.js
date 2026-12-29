import axiosClient from './axiosClient.js';
import API_CONFIG from '../constants/apiConfig.js';

export const aiInterviewApi = {
  list: (params) => axiosClient.get(API_CONFIG.AI_INTERVIEW.LIST, { params }).then((r) => r.data),
  create: (payload) => axiosClient.post(API_CONFIG.AI_INTERVIEW.CREATE, payload).then((r) => r.data),
  getById: (interviewId) => axiosClient.get(API_CONFIG.AI_INTERVIEW.DETAIL(interviewId)).then((r) => r.data),
  generateQuestions: (payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.GENERATE_QUESTIONS, payload).then((r) => r.data),
  submitAnswers: (interviewId, answers) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.SUBMIT_ANSWERS(interviewId), { answers }).then((r) => r.data),
  evaluate: (interviewId) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.EVALUATE(interviewId)).then((r) => r.data),
  getReport: (interviewId) =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.REPORT(interviewId)).then((r) => r.data),
  downloadReport: (interviewId) =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.DOWNLOAD_REPORT(interviewId), { responseType: 'blob' }),

  // Compiler & Assessments (MCQ + Coding)
  getCompilerLanguages: () =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.COMPILER_LANGUAGES).then((r) => r.data),
  runCompiler: (payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.COMPILER_RUN, payload).then((r) => r.data),

  listAssessments: (params) =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.ASSESSMENTS_LIST, { params }).then((r) => r.data),
  generateAssessment: (payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.ASSESSMENTS_GENERATE, payload).then((r) => r.data),
  createAssessment: (payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.ASSESSMENTS_CREATE, payload).then((r) => r.data),
  getAssessmentById: (id) =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.ASSESSMENTS_DETAIL(id)).then((r) => r.data),

  listPortalAssessments: () =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.PORTAL_ASSESSMENTS).then((r) => r.data),
  getPortalAssessmentById: (id) =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.PORTAL_ASSESSMENT_DETAIL(id)).then((r) => r.data),
  startPortalAssessment: (id) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.PORTAL_ASSESSMENT_START(id)).then((r) => r.data),
  submitPortalAssessment: (id, payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.PORTAL_ASSESSMENT_SUBMIT(id), payload).then((r) => r.data),
};
