import axiosClient from './axiosClient.js';
import API_CONFIG from '../constants/apiConfig.js';

export const candidateApi = {
  list: (params) => axiosClient.get(API_CONFIG.CANDIDATES.LIST, { params }).then((r) => r.data),
  getById: (candidateId) => axiosClient.get(API_CONFIG.CANDIDATES.DETAIL(candidateId)).then((r) => r.data),
  update: (candidateId, payload) =>
    axiosClient.patch(API_CONFIG.CANDIDATES.UPDATE(candidateId), payload).then((r) => r.data),
  remove: (candidateId) => axiosClient.delete(API_CONFIG.CANDIDATES.DELETE(candidateId)).then((r) => r.data),
  uploadResumes: (jobId, files) => {
    const formData = new FormData();
    formData.append('jobId', jobId);
    files.forEach((file) => formData.append('resumes', file));
    return axiosClient
      .post(API_CONFIG.CANDIDATES.UPLOAD_RESUMES, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  },
  getDownloadUrl: (candidateId, resumeId) =>
    `${API_CONFIG.BASE_URL}${API_CONFIG.CANDIDATES.DOWNLOAD_RESUME(candidateId, resumeId)}`,
  downloadResume: (candidateId, resumeId) =>
    axiosClient.get(API_CONFIG.CANDIDATES.DOWNLOAD_RESUME(candidateId, resumeId), {
      responseType: 'blob',
    }),
  updateApplicationStatus: (applicationId, payload) =>
    axiosClient.patch(API_CONFIG.CANDIDATES.UPDATE_APPLICATION_STATUS(applicationId), payload).then((r) => r.data),
  getActivity: (candidateId) =>
    axiosClient.get(API_CONFIG.CANDIDATES.ACTIVITY(candidateId)).then((r) => r.data),

  // Candidate Portal endpoints
  getPortalProfile: () => axiosClient.get(API_CONFIG.CANDIDATES.PORTAL_PROFILE).then((r) => r.data),
  updatePortalProfile: (payload) =>
    axiosClient.patch(API_CONFIG.CANDIDATES.PORTAL_PROFILE, payload).then((r) => r.data),
  uploadPortalResume: (file) => {
    const formData = new FormData();
    formData.append('resume', file);
    return axiosClient
      .post(API_CONFIG.CANDIDATES.PORTAL_RESUME, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  },
  downloadPortalResume: () =>
    axiosClient.get(API_CONFIG.CANDIDATES.PORTAL_RESUME_DOWNLOAD, { responseType: 'blob' }),
  getPortalApplications: () =>
    axiosClient.get(API_CONFIG.CANDIDATES.PORTAL_APPLICATIONS).then((r) => r.data),
  applyToJob: (jobId, file = null) => {
    if (file) {
      const formData = new FormData();
      formData.append('resume', file);
      return axiosClient
        .post(API_CONFIG.CANDIDATES.PORTAL_APPLY(jobId), formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        .then((r) => r.data);
    }
    return axiosClient.post(API_CONFIG.CANDIDATES.PORTAL_APPLY(jobId), {}).then((r) => r.data);
  },
};
