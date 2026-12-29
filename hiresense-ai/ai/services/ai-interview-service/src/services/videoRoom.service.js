import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { ApiError } from '@hiresense/backend-shared';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { uploadInterviewVideoRecording } from './cloudinaryStorage.service.js';

function normalizeEmails(emails) {
  return [...new Set((emails || []).map((e) => String(e).toLowerCase().trim()).filter(Boolean))].slice(0, 10);
}

function buildJoinUrl(roomCode) {
  return `${env.FRONTEND_URL.replace(/\/+$/, '')}/interview-room/${roomCode}`;
}

async function fetchInternal(url, companyId, correlationId, method = 'GET', body) {
  try {
    const res = await fetch(url, {
      method,
      headers: {
        'content-type': 'application/json',
        'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
        ...(companyId ? { 'x-company-id': companyId } : {}),
        'x-correlation-id': correlationId || '',
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data;
  } catch {
    return null;
  }
}

export async function createVideoRoom(companyId, userId, userEmail, input) {
  if (!companyId) throw new ApiError(400, 'Company context required', 'NO_COMPANY');

  const roomCode = `hs-${crypto.randomBytes(5).toString('hex')}`;
  const allowedEmails = normalizeEmails(input.allowedEmails);
  if (allowedEmails.length === 0) {
    throw new ApiError(400, 'At least one allowed email must be registered', 'NO_ALLOWED_EMAILS');
  }

  const room = await prisma.videoInterviewRoom.create({
    data: {
      companyId,
      roomCode,
      title: input.title,
      jobId: input.jobId || null,
      candidateId: input.candidateId || null,
      createdByUserId: userId,
      createdByEmail: userEmail ? userEmail.toLowerCase() : null,
      maxParticipants: Math.min(10, Math.max(2, Number(input.maxParticipants || 10))),
      allowedEmails,
      scheduledAt: input.scheduledAt ? new Date(input.scheduledAt) : new Date(),
      status: 'SCHEDULED',
    },
    include: {
      recordings: { orderBy: { createdAt: 'desc' } },
      invites: { orderBy: { sentAt: 'desc' } },
    },
  });

  return { ...room, joinUrl: buildJoinUrl(room.roomCode) };
}

export async function listVideoRooms(companyId, correlationId) {
  const rooms = await prisma.videoInterviewRoom.findMany({
    where: { companyId },
    include: {
      recordings: { orderBy: { createdAt: 'desc' } },
      invites: { orderBy: { sentAt: 'desc' } },
    },
    orderBy: { createdAt: 'desc' },
  });

  const jobIds = [...new Set(rooms.map((r) => r.jobId).filter(Boolean))];
  let jobsMap = new Map();
  if (jobIds.length > 0) {
    const jobs = await fetchInternal(
      `${env.JOB_SERVICE_URL}/api/v1/jobs/internal/batch`,
      companyId,
      correlationId,
      'POST',
      { jobIds }
    );
    if (Array.isArray(jobs)) {
      jobsMap = new Map(jobs.map((j) => [j.id, j]));
    }
  }

  return rooms.map((room) => ({
    ...room,
    joinUrl: buildJoinUrl(room.roomCode),
    job: room.jobId ? jobsMap.get(room.jobId) || null : null,
  }));
}

export async function getVideoRoomById(companyId, roomId) {
  const room = await prisma.videoInterviewRoom.findFirst({
    where: { id: roomId, companyId },
    include: {
      recordings: { orderBy: { createdAt: 'desc' } },
      invites: { orderBy: { sentAt: 'desc' } },
    },
  });
  if (!room) throw new ApiError(404, 'Video interview room not found', 'ROOM_NOT_FOUND');
  return { ...room, joinUrl: buildJoinUrl(room.roomCode) };
}

export async function updateAllowedEmails(companyId, roomId, allowedEmails) {
  await getVideoRoomById(companyId, roomId);
  const normalized = normalizeEmails(allowedEmails);
  const updated = await prisma.videoInterviewRoom.update({
    where: { id: roomId },
    data: { allowedEmails: normalized },
    include: {
      recordings: { orderBy: { createdAt: 'desc' } },
      invites: { orderBy: { sentAt: 'desc' } },
    },
  });
  return { ...updated, joinUrl: buildJoinUrl(updated.roomCode) };
}

export async function updateRoomStatus(companyId, roomId, status) {
  await getVideoRoomById(companyId, roomId);
  const updated = await prisma.videoInterviewRoom.update({
    where: { id: roomId },
    data: { status },
    include: {
      recordings: { orderBy: { createdAt: 'desc' } },
      invites: { orderBy: { sentAt: 'desc' } },
    },
  });
  return { ...updated, joinUrl: buildJoinUrl(updated.roomCode) };
}

export async function sendVideoInvites(companyId, roomId, { sendToAll, recipients, customMessage }, correlationId) {
  const room = await getVideoRoomById(companyId, roomId);
  const currentAllowed = normalizeEmails(room.allowedEmails);

  let targetList = (recipients || []).map((r) => ({
    email: r.email.toLowerCase().trim(),
    role: r.role || 'OTHER',
  }));

  if (sendToAll || targetList.length === 0) {
    targetList = currentAllowed.map((email) => ({ email, role: 'PARTICIPANT' }));
  }

  // Ensure any newly emailed invitees are also registered on the room link (up to 10 max)
  const mergedEmails = normalizeEmails([...currentAllowed, ...targetList.map((t) => t.email)]);
  if (mergedEmails.length !== currentAllowed.length) {
    await prisma.videoInterviewRoom.update({
      where: { id: room.id },
      data: { allowedEmails: mergedEmails },
    });
  }

  const joinUrl = buildJoinUrl(room.roomCode);
  const scheduledText = room.scheduledAt ? new Date(room.scheduledAt).toLocaleString() : 'Flexible / Now';
  const results = [];

  for (const target of targetList) {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
        <h2 style="color: #312e81; margin-top: 0;">HireSense AI — Video Interview Invitation</h2>
        <p style="color: #334155;">You have been invited as <strong>${target.role}</strong> to join the video interview:</p>
        <div style="background: #f8fafc; padding: 14px 16px; border-radius: 8px; margin: 16px 0;">
          <p style="margin: 4px 0;"><strong>Session:</strong> ${room.title}</p>
          <p style="margin: 4px 0;"><strong>Scheduled:</strong> ${scheduledText}</p>
          <p style="margin: 4px 0;"><strong>Registered Email:</strong> ${target.email}</p>
          <p style="margin: 4px 0;"><strong>Capacity:</strong> Up to ${room.maxParticipants} participants</p>
        </div>
        ${customMessage ? `<p style="color: #475569; font-style: italic;">"${customMessage}"</p>` : ''}
        <p style="margin: 22px 0;">
          <a href="${joinUrl}" style="background: #4f46e5; color: #ffffff; text-decoration: none; padding: 12px 22px; border-radius: 8px; font-weight: bold; display: inline-block;">
            Join Video Interview Room
          </a>
        </p>
        <p style="font-size: 12px; color: #64748b;">
          Platform Link: <a href="${joinUrl}">${joinUrl}</a><br/>
          Note: Only email addresses registered by HR on this link can enter the room. Please sign in with <strong>${target.email}</strong>.
        </p>
      </div>
    `;

    let emailStatus = 'FAILED';
    let errorMessage = null;

    try {
      const res = await fetch(`${env.NOTIFICATION_SERVICE_URL}/api/v1/notifications/internal/send-email`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
          'x-correlation-id': correlationId || '',
        },
        body: JSON.stringify({
          companyId,
          to: target.email,
          subject: `Video Interview Invite: ${room.title} — HireSense AI`,
          html,
          templateName: 'video_interview_invite',
        }),
        signal: AbortSignal.timeout(10000),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.data) {
        emailStatus = json.data.status || 'SENT';
        errorMessage = json.data.errorMessage || null;
      } else {
        errorMessage = json?.message || `Notification service HTTP ${res.status}`;
      }
    } catch (err) {
      errorMessage = err.message;
    }

    const log = await prisma.videoInterviewInviteLog.create({
      data: {
        roomId: room.id,
        recipientEmail: target.email,
        recipientRole: target.role,
        status: emailStatus,
        errorMessage,
      },
    });
    results.push(log);
  }

  return { joinUrl, allowedEmails: mergedEmails, invites: results };
}

export async function authorizeJoinByRoomCode(roomCode, { email }) {
  if (!email) {
    throw new ApiError(401, 'Authenticated email is required to join this interview link', 'EMAIL_REQUIRED');
  }

  const room = await prisma.videoInterviewRoom.findUnique({
    where: { roomCode },
  });
  if (!room) {
    throw new ApiError(404, 'Interview room link not found', 'ROOM_NOT_FOUND');
  }
  if (room.status === 'ENDED') {
    throw new ApiError(403, 'This interview session has already ended', 'ROOM_ENDED');
  }

  const allowedSet = new Set(normalizeEmails(room.allowedEmails));
  const normalizedUserEmail = String(email).toLowerCase().trim();

  if (!allowedSet.has(normalizedUserEmail)) {
    throw new ApiError(
      403,
      `Access denied: ${normalizedUserEmail} is not registered on this interview link. Ask HR to add your email.`,
      'EMAIL_NOT_REGISTERED'
    );
  }

  if (room.status === 'SCHEDULED') {
    await prisma.videoInterviewRoom.update({
      where: { id: room.id },
      data: { status: 'LIVE' },
    });
  }

  return {
    authorized: true,
    room: {
      id: room.id,
      roomCode: room.roomCode,
      title: room.title,
      companyId: room.companyId,
      maxParticipants: room.maxParticipants,
      allowedEmails: normalizeEmails(room.allowedEmails),
      scheduledAt: room.scheduledAt,
      status: room.status === 'SCHEDULED' ? 'LIVE' : room.status,
      joinUrl: buildJoinUrl(room.roomCode),
    },
  };
}

export async function saveRecording({ roomCode, userEmail, file, durationSeconds }) {
  if (!file) throw new ApiError(400, 'Recording video file is required', 'NO_RECORDING_FILE');

  const auth = await authorizeJoinByRoomCode(roomCode, { email: userEmail });
  const room = auth.room;

  const safeExt = path.extname(file.originalname || '.webm') || '.webm';
  const fileName = `${room.roomCode}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}${safeExt}`;

  const stored = await uploadInterviewVideoRecording({
    companyId: room.companyId,
    interviewId: `room-${room.roomCode}`,
    buffer: file.buffer,
    mimeType: file.mimetype || 'video/webm',
    originalName: fileName,
  });

  return prisma.videoInterviewRecording.create({
    data: {
      roomId: room.id,
      companyId: room.companyId,
      recordedByEmail: userEmail ? userEmail.toLowerCase() : null,
      fileName,
      mimeType: stored.mimeType || 'video/webm',
      fileSizeBytes: stored.bytes || file.buffer.length,
      storagePath: stored.url,
      durationSeconds: durationSeconds ? Number(durationSeconds) : stored.durationSeconds,
    },
  });
}

export async function streamRecording(companyId, roomId, recordingId, rangeHeader, res) {
  const rec = await prisma.videoInterviewRecording.findFirst({
    where: { id: recordingId, roomId, companyId },
  });
  if (!rec) throw new ApiError(404, 'Recording not found', 'RECORDING_NOT_FOUND');

  if (rec.storagePath.startsWith('http')) {
    return res.redirect(rec.storagePath);
  }

  let stat;
  try {
    stat = await fs.stat(rec.storagePath);
  } catch {
    throw new ApiError(404, 'Recording media file missing on disk', 'MEDIA_NOT_FOUND');
  }

  const fileSize = stat.size;
  const contentType = rec.mimeType || 'video/webm';

  if (rangeHeader) {
    const parts = rangeHeader.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;

    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': contentType,
    });
    fsSync.createReadStream(rec.storagePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    'Content-Length': fileSize,
    'Content-Type': contentType,
  });
  fsSync.createReadStream(rec.storagePath).pipe(res);
}
