import axiosClient from './axiosClient.js';
import API_CONFIG from '../constants/apiConfig.js';

export const notificationApi = {
  list: (params) => axiosClient.get(API_CONFIG.NOTIFICATIONS.LIST, { params }).then((r) => r.data),
  markRead: (id) => axiosClient.patch(API_CONFIG.NOTIFICATIONS.MARK_READ(id)).then((r) => r.data),
  markAllRead: () => axiosClient.patch(API_CONFIG.NOTIFICATIONS.MARK_ALL_READ).then((r) => r.data),
};
