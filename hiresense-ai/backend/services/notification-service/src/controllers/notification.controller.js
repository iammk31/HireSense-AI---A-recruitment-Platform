import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as notificationService from '../services/notification.service.js';

export const listNotifications = asyncHandler(async (req, res) => {
  const result = await notificationService.listNotifications(
    req.authContext.companyId,
    req.authContext.userId,
    req.query
  );
  return ApiResponse.success(
    res,
    { items: result.items, unreadCount: result.unreadCount },
    'Notifications retrieved',
    200,
    result.meta
  );
});

export const markRead = asyncHandler(async (req, res) => {
  const updated = await notificationService.markNotificationRead(
    req.authContext.companyId,
    req.authContext.userId,
    req.params.id
  );
  return ApiResponse.success(res, updated, 'Notification marked as read');
});

export const markAllRead = asyncHandler(async (req, res) => {
  const result = await notificationService.markAllRead(
    req.authContext.companyId,
    req.authContext.userId
  );
  return ApiResponse.success(res, result, 'All notifications marked as read');
});

export const sendInternalEmail = asyncHandler(async (req, res) => {
  const log = await notificationService.sendEmail({
    companyId: req.body.companyId || req.authContext.companyId || '00000000-0000-0000-0000-000000000000',
    to: req.body.to,
    subject: req.body.subject,
    html: req.body.html,
    templateName: req.body.templateName || 'video_interview_invite',
  });
  return ApiResponse.success(res, log, 'Email processed');
});
