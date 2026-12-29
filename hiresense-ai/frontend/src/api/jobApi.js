import axiosClient from './axiosClient.js';
import API_CONFIG from '../constants/apiConfig.js';

export const jobApi = {
  list: (params) => axiosClient.get(API_CONFIG.JOBS.LIST, { params }).then((r) => r.data),
  listPortal: (params) => axiosClient.get(API_CONFIG.JOBS.PORTAL_LIST, { params }).then((r) => r.data),
  getPortalById: (jobId) => axiosClient.get(API_CONFIG.JOBS.PORTAL_DETAIL(jobId)).then((r) => r.data),
  create: (payload) => axiosClient.post(API_CONFIG.JOBS.CREATE, payload).then((r) => r.data),
  getById: (jobId) => axiosClient.get(API_CONFIG.JOBS.DETAIL(jobId)).then((r) => r.data),
  update: (jobId, payload) => axiosClient.patch(API_CONFIG.JOBS.UPDATE(jobId), payload).then((r) => r.data),
  remove: (jobId) => axiosClient.delete(API_CONFIG.JOBS.DELETE(jobId)).then((r) => r.data),
  updateStatus: (jobId, status) =>
    axiosClient.patch(API_CONFIG.JOBS.UPDATE_STATUS(jobId), { status }).then((r) => r.data),
  generateAiDescription: (payload) =>
    axiosClient.post(API_CONFIG.JOBS.AI_GENERATE_JD, payload).then((r) => r.data),
};
