import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';

function signCloudinaryParams(params, apiSecret) {
  const sorted = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== null && params[k] !== '')
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&');
  return crypto.createHash('sha1').update(`${sorted}${apiSecret}`).digest('hex');
}

export async function uploadInterviewVideoRecording({
  companyId,
  interviewId,
  buffer,
  mimeType = 'video/webm',
  originalName = 'ai-interview.webm',
}) {
  const safeBase = String(originalName || 'ai-interview.webm').replace(/[^a-zA-Z0-9._-]/g, '_');
  const publicId = `ai-interview-${interviewId}-${Date.now()}`;

  if (env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET) {
    const timestamp = Math.floor(Date.now() / 1000);
    const folder = `hiresense/ai-interviews/${companyId}`;
    const signature = signCloudinaryParams({ folder, public_id: publicId, timestamp }, env.CLOUDINARY_API_SECRET);

    const formData = new FormData();
    formData.append('file', new Blob([buffer], { type: mimeType || 'video/webm' }), safeBase);
    formData.append('api_key', env.CLOUDINARY_API_KEY);
    formData.append('timestamp', String(timestamp));
    formData.append('folder', folder);
    formData.append('public_id', publicId);
    formData.append('signature', signature);

    const uploadUrl = `https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/video/upload`;
    const res = await fetch(uploadUrl, {
      method: 'POST',
      body: formData,
      signal: AbortSignal.timeout(120000),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.secure_url) {
      throw new Error(data?.error?.message || `Cloudinary video upload failed (${res.status})`);
    }

    return {
      provider: 'CLOUDINARY',
      publicId: data.public_id,
      url: data.secure_url,
      bytes: data.bytes || buffer.length,
      durationSeconds: data.duration ? Math.round(data.duration) : null,
      mimeType: mimeType || 'video/webm',
    };
  }

  // Fallback to local filesystem if Cloudinary credentials are absent
  const relPath = path.join('ai-interviews', companyId, `${Date.now()}-${safeBase}`);
  const fullPath = path.resolve(env.LOCAL_UPLOAD_DIR, relPath);
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, buffer);

  return {
    provider: 'LOCAL',
    publicId: fullPath,
    url: fullPath,
    bytes: buffer.length,
    durationSeconds: null,
    mimeType: mimeType || 'video/webm',
  };
}
