import axiosClient from './axiosClient.js';
import API_CONFIG from '../constants/apiConfig.js';

export const analyticsApi = {
  getOverview: () => axiosClient.get(API_CONFIG.ANALYTICS.OVERVIEW).then((r) => r.data),
  getPipeline: () => axiosClient.get(API_CONFIG.ANALYTICS.PIPELINE).then((r) => r.data),
  getJobsPerformance: () => axiosClient.get(API_CONFIG.ANALYTICS.JOBS_PERFORMANCE).then((r) => r.data),
  getInterviews: () => axiosClient.get(API_CONFIG.ANALYTICS.INTERVIEWS).then((r) => r.data),
  getAiProcessing: () => axiosClient.get(API_CONFIG.ANALYTICS.AI_PROCESSING).then((r) => r.data),
  getAdminSummary: () => axiosClient.get(API_CONFIG.ANALYTICS.ADMIN_SUMMARY).then((r) => r.data),
};
