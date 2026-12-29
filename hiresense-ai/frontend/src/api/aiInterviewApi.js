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

  // Candidate Portal AI Bot Interviews
  listPortalInterviews: () =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.PORTAL_INTERVIEWS).then((r) => r.data),
  getPortalInterviewById: (id) =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.PORTAL_INTERVIEW_DETAIL(id)).then((r) => r.data),
  startPortalInterview: (id) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.PORTAL_INTERVIEW_START(id)).then((r) => r.data),
  submitPortalBotTurn: (id, payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.PORTAL_INTERVIEW_TURN(id), payload).then((r) => r.data),
  completePortalInterview: (id) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.PORTAL_INTERVIEW_COMPLETE(id)).then((r) => r.data),
  recordPortalProctoringEvent: (id, payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.PORTAL_INTERVIEW_PROCTORING(id), payload).then((r) => r.data),
  abandonPortalInterview: (id, payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.PORTAL_INTERVIEW_ABANDON(id), payload).then((r) => r.data),
  uploadPortalInterviewRecording: (id, blob, { durationSeconds, proctoringEvents } = {}) => {
    const formData = new FormData();
    formData.append('recording', blob, `ai-interview-${id}-${Date.now()}.webm`);
    if (durationSeconds !== undefined) formData.append('durationSeconds', String(Math.round(durationSeconds)));
    if (proctoringEvents) formData.append('proctoringEvents', JSON.stringify(proctoringEvents));
    return axiosClient
      .post(API_CONFIG.AI_INTERVIEW.PORTAL_INTERVIEW_RECORDING(id), formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 120000,
      })
      .then((r) => r.data);
  },
  getInterviewRecordingStreamUrl: (interviewId, accessToken) =>
    `${API_CONFIG.BASE_URL}${API_CONFIG.AI_INTERVIEW.INTERVIEW_RECORDING_STREAM(interviewId)}?token=${encodeURIComponent(accessToken || '')}`,

  // Video Interview Rooms & Recordings
  listVideoRooms: () =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.VIDEO_ROOMS).then((r) => r.data),
  createVideoRoom: (payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.VIDEO_ROOMS, payload).then((r) => r.data),
  getVideoRoomById: (roomId) =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.VIDEO_ROOM_DETAIL(roomId)).then((r) => r.data),
  updateVideoRoomEmails: (roomId, allowedEmails) =>
    axiosClient.patch(API_CONFIG.AI_INTERVIEW.VIDEO_ROOM_EMAILS(roomId), { allowedEmails }).then((r) => r.data),
  updateVideoRoomStatus: (roomId, status) =>
    axiosClient.patch(API_CONFIG.AI_INTERVIEW.VIDEO_ROOM_STATUS(roomId), { status }).then((r) => r.data),
  sendVideoRoomInvites: (roomId, payload) =>
    axiosClient.post(API_CONFIG.AI_INTERVIEW.VIDEO_ROOM_INVITES(roomId), payload).then((r) => r.data),
  joinVideoRoom: (roomCode) =>
    axiosClient.get(API_CONFIG.AI_INTERVIEW.VIDEO_ROOM_JOIN(roomCode)).then((r) => r.data),
  uploadVideoRecording: (roomCode, blob, durationSeconds) => {
    const formData = new FormData();
    formData.append('recording', blob, `interview-${roomCode}-${Date.now()}.webm`);
    if (durationSeconds !== undefined) formData.append('durationSeconds', String(durationSeconds));
    return axiosClient
      .post(API_CONFIG.AI_INTERVIEW.VIDEO_ROOM_RECORDING_UPLOAD(roomCode), formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 120000,
      })
      .then((r) => r.data);
  },
  getRecordingStreamUrl: (roomId, recordingId, accessToken) =>
    `${API_CONFIG.BASE_URL}${API_CONFIG.AI_INTERVIEW.VIDEO_ROOM_RECORDING_STREAM(roomId, recordingId)}?token=${encodeURIComponent(accessToken || '')}`,
};
