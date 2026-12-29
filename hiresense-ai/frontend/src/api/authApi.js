import axiosClient from './axiosClient.js';
import API_CONFIG from '../constants/apiConfig.js';

export const authApi = {
  register: (payload) => axiosClient.post(API_CONFIG.AUTH.REGISTER, payload).then((r) => r.data),
  login: (payload) => axiosClient.post(API_CONFIG.AUTH.LOGIN, payload).then((r) => r.data),
  logout: (refreshToken) => axiosClient.post(API_CONFIG.AUTH.LOGOUT, { refreshToken }).then((r) => r.data),
  forgotPassword: (email) => axiosClient.post(API_CONFIG.AUTH.FORGOT_PASSWORD, { email }).then((r) => r.data),
  resetPassword: (payload) => axiosClient.post(API_CONFIG.AUTH.RESET_PASSWORD, payload).then((r) => r.data),
  getMe: () => axiosClient.get(API_CONFIG.AUTH.ME).then((r) => r.data),
  updateMe: (payload) => axiosClient.patch(API_CONFIG.AUTH.ME, payload).then((r) => r.data),
};
