import multer from 'multer';
import { ApiResponse, asyncHandler } from '@hiresense/backend-shared';
import * as videoRoomService from '../services/videoRoom.service.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 200 * 1024 * 1024, // 200 MB max recording upload
  },
});

export const uploadRecordingMiddleware = upload.single('recording');

export const createRoom = asyncHandler(async (req, res) => {
  const room = await videoRoomService.createVideoRoom(
    req.authContext.companyId,
    req.authContext.userId,
    req.authContext.email,
    req.body
  );
  return ApiResponse.created(res, room, 'Video interview room created');
});

export const listRooms = asyncHandler(async (req, res) => {
  const rooms = await videoRoomService.listVideoRooms(req.authContext.companyId, req.correlationId);
  return ApiResponse.success(res, rooms);
});

export const getRoom = asyncHandler(async (req, res) => {
  const room = await videoRoomService.getVideoRoomById(req.authContext.companyId, req.params.roomId);
  return ApiResponse.success(res, room);
});

export const updateEmails = asyncHandler(async (req, res) => {
  const room = await videoRoomService.updateAllowedEmails(
    req.authContext.companyId,
    req.params.roomId,
    req.body.allowedEmails
  );
  return ApiResponse.success(res, room, 'Registered emails updated');
});

export const updateStatus = asyncHandler(async (req, res) => {
  const room = await videoRoomService.updateRoomStatus(
    req.authContext.companyId,
    req.params.roomId,
    req.body.status
  );
  return ApiResponse.success(res, room, 'Room status updated');
});

export const sendInvites = asyncHandler(async (req, res) => {
  const result = await videoRoomService.sendVideoInvites(
    req.authContext.companyId,
    req.params.roomId,
    req.body,
    req.correlationId
  );
  return ApiResponse.success(res, result, 'Invite emails processed');
});

export const joinRoomInfo = asyncHandler(async (req, res) => {
  const data = await videoRoomService.authorizeJoinByRoomCode(req.params.roomCode, {
    email: req.authContext.email,
    userId: req.authContext.userId,
    role: req.authContext.role,
  });
  return ApiResponse.success(res, data);
});

export const authorizeInternal = asyncHandler(async (req, res) => {
  const data = await videoRoomService.authorizeJoinByRoomCode(req.params.roomCode, req.body);
  return ApiResponse.success(res, data);
});

export const uploadRecording = asyncHandler(async (req, res) => {
  const rec = await videoRoomService.saveRecording({
    roomCode: req.params.roomCode,
    userEmail: req.authContext.email,
    file: req.file,
    durationSeconds: req.body?.durationSeconds,
  });
  return ApiResponse.created(res, rec, 'Interview recording saved');
});

export const streamRecording = asyncHandler(async (req, res) => {
  await videoRoomService.streamRecording(
    req.authContext.companyId,
    req.params.roomId,
    req.params.recordingId,
    req.headers.range,
    res
  );
});
