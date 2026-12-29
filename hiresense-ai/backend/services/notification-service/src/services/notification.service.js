import nodemailer from 'nodemailer';
import { ApiError, parsePagination } from '@hiresense/backend-shared';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';

let mailTransport;
function getMailTransport() {
  if (!mailTransport && env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS) {
    mailTransport = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: Boolean(env.SMTP_SECURE_BOOL),
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
  }
  return mailTransport;
}

export async function listNotifications(companyId, userId, query = {}) {
  const { page, limit, skip } = parsePagination(query);
  const where = {
    companyId,
    OR: [{ userId }, { userId: null }],
  };

  const [items, total, unreadCount] = await Promise.all([
    prisma.notification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.notification.count({ where }),
    prisma.notification.count({ where: { ...where, isRead: false } }),
  ]);

  return {
    items,
    unreadCount,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  };
}

export async function markNotificationRead(companyId, userId, notificationId) {
  const existing = await prisma.notification.findFirst({
    where: { id: notificationId, companyId, OR: [{ userId }, { userId: null }] },
  });
  if (!existing) throw new ApiError(404, 'Notification not found', 'NOTIFICATION_NOT_FOUND');

  return prisma.notification.update({
    where: { id: notificationId },
    data: { isRead: true, readAt: new Date() },
  });
}

export async function markAllRead(companyId, userId) {
  await prisma.notification.updateMany({
    where: { companyId, isRead: false, OR: [{ userId }, { userId: null }] },
    data: { isRead: true, readAt: new Date() },
  });
  return { updated: true };
}

export async function createNotification({ companyId, userId = null, type, title, message, metadata }) {
  return prisma.notification.create({
    data: { companyId, userId, type, title, message, metadata },
  });
}

export async function sendEmail({ companyId, notificationId = null, to, subject, html, templateName }) {
  const transport = getMailTransport();
  if (!transport) {
    return prisma.emailLog.create({
      data: {
        companyId,
        notificationId,
        recipientEmail: to,
        subject,
        templateName,
        status: 'QUEUED',
      },
    });
  }

  try {
    const info = await transport.sendMail({ from: env.EMAIL_FROM, to, subject, html });
    return prisma.emailLog.create({
      data: {
        companyId,
        notificationId,
        recipientEmail: to,
        subject,
        templateName,
        status: 'SENT',
        providerMessageId: info.messageId,
        sentAt: new Date(),
      },
    });
  } catch (err) {
    return prisma.emailLog.create({
      data: {
        companyId,
        notificationId,
        recipientEmail: to,
        subject,
        templateName,
        status: 'FAILED',
        errorMessage: err.message,
      },
    });
  }
}
