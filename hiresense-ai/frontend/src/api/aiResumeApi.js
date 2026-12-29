import axiosClient from './axiosClient.js';
import API_CONFIG from '../constants/apiConfig.js';

export const aiResumeApi = {
  getJobStatus: (jobId) =>
    axiosClient.get(API_CONFIG.AI_RESUME.JOB_PROCESSING_STATUS(jobId)).then((r) => r.data),
  getJobMatches: (jobId) =>
    axiosClient.get(API_CONFIG.AI_RESUME.JOB_MATCHES(jobId)).then((r) => r.data),
  rematchJob: (jobId) =>
    axiosClient.post(API_CONFIG.AI_RESUME.JOB_REMATCH(jobId)).then((r) => r.data),
  getCandidateAnalysis: (candidateId) =>
    axiosClient.get(API_CONFIG.AI_RESUME.CANDIDATE_ANALYSIS(candidateId)).then((r) => r.data),
  askCandidateRag: (candidateId, question, jobId) =>
    axiosClient.post(API_CONFIG.AI_RESUME.CANDIDATE_RAG_ASK(candidateId), { question, jobId }).then((r) => r.data),
};
