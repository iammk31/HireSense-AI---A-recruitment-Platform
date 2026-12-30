import axiosClient from './axiosClient.js';
import API_CONFIG from '../constants/apiConfig.js';

export const companyApi = {
  createCompany: (payload) => axiosClient.post(API_CONFIG.COMPANY.CREATE, payload).then((r) => r.data),
  getCurrent: () => axiosClient.get(API_CONFIG.COMPANY.CURRENT).then((r) => r.data),
  updateCurrent: (payload) => axiosClient.patch(API_CONFIG.COMPANY.CURRENT, payload).then((r) => r.data),
  listMembers: () => axiosClient.get(API_CONFIG.COMPANY.MEMBERS).then((r) => r.data),
  createMember: (payload) => axiosClient.post(API_CONFIG.COMPANY.MEMBERS, payload).then((r) => r.data),
  updateMemberRole: (memberId, payload) =>
    axiosClient.patch(API_CONFIG.COMPANY.MEMBER_ROLE(memberId), payload).then((r) => r.data),
  removeMember: (memberId) => axiosClient.delete(API_CONFIG.COMPANY.REMOVE_MEMBER(memberId)).then((r) => r.data),
  listInvitations: () => axiosClient.get(API_CONFIG.COMPANY.INVITATIONS).then((r) => r.data),
  inviteMember: (payload) => axiosClient.post(API_CONFIG.COMPANY.INVITATIONS, payload).then((r) => r.data),
  revokeInvitation: (id) => axiosClient.delete(API_CONFIG.COMPANY.REVOKE_INVITATION(id)).then((r) => r.data),
  acceptInvitation: (token) => axiosClient.post(API_CONFIG.COMPANY.ACCEPT_INVITATION(token)).then((r) => r.data),
  getSettings: () => axiosClient.get(API_CONFIG.COMPANY.SETTINGS).then((r) => r.data),
  updateSettings: (payload) => axiosClient.patch(API_CONFIG.COMPANY.SETTINGS, payload).then((r) => r.data),
  getSidebarConfig: () => axiosClient.get(API_CONFIG.COMPANY.SIDEBAR_CONFIG).then((r) => r.data),
  updateSidebarConfig: (payload) =>
    axiosClient.patch(API_CONFIG.COMPANY.SIDEBAR_CONFIG, payload).then((r) => r.data),
};
