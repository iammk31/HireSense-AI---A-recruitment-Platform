import multer from 'multer';
import { fileTypeFromBuffer } from 'file-type';
import { ApiError } from '@hiresense/backend-shared';
import { env } from '../config/env.js';

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: env.MAX_RESUME_SIZE_MB * 1024 * 1024,
    files: 20,
  },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new ApiError(
          400,
          `Unsupported file type: ${file.originalname}. Allowed: PDF, DOCX, DOC, PNG, JPG, WEBP.`,
          'INVALID_FILE_TYPE'
        )
      );
    }
  },
});

export const uploadResumesMiddleware = upload.array('resumes', 20);
export const uploadSingleResumeMiddleware = upload.single('resume');

export async function verifyMagicBytes(files) {
  for (const file of files) {
    if (!file) continue;
    const detected = await fileTypeFromBuffer(file.buffer);
    const isPdf = detected?.mime === 'application/pdf';
    const isZipDocx =
      detected?.mime === 'application/zip' ||
      detected?.mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    const isLegacyDoc = detected?.mime === 'application/x-cfb';
    const isImage = ['image/png', 'image/jpeg', 'image/webp'].includes(detected?.mime);

    if (!isPdf && !isZipDocx && !isLegacyDoc && !isImage) {
      throw new ApiError(400, `File ${file.originalname} failed binary signature verification`, 'INVALID_FILE_SIGNATURE');
    }
  }
}
