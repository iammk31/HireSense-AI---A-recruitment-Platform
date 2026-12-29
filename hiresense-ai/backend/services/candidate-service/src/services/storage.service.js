import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v2 as cloudinary } from 'cloudinary';
import { env } from '../config/env.js';

let s3Client;
function getS3Client() {
  if (!s3Client) {
    s3Client = new S3Client({
      region: env.AWS_REGION || 'us-east-1',
      credentials:
        env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY
          ? { accessKeyId: env.AWS_ACCESS_KEY_ID, secretAccessKey: env.AWS_SECRET_ACCESS_KEY }
          : undefined,
    });
  }
  return s3Client;
}

if (env.STORAGE_PROVIDER === 'cloudinary' && env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
  });
}

export async function uploadResumeFile({ companyId, originalName, mimeType, buffer }) {
  const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storageKey = `resumes/${companyId}/${Date.now()}-${crypto.randomBytes(6).toString('hex')}-${safeName}`;

  if (env.STORAGE_PROVIDER === 's3') {
    await getS3Client().send(
      new PutObjectCommand({
        Bucket: env.AWS_S3_BUCKET,
        Key: storageKey,
        Body: buffer,
        ContentType: mimeType,
      })
    );
    return {
      storageProvider: 'S3',
      storageKey,
      fileUrl: `s3://${env.AWS_S3_BUCKET}/${storageKey}`,
    };
  }

  if (env.STORAGE_PROVIDER === 'cloudinary') {
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: 'raw', public_id: storageKey, folder: 'hiresense' },
        (err, res) => (err ? reject(err) : resolve(res))
      );
      stream.end(buffer);
    });
    return {
      storageProvider: 'CLOUDINARY',
      storageKey: result.public_id,
      fileUrl: result.secure_url,
    };
  }

  // Local filesystem adapter (default for local development)
  const fullPath = path.resolve(env.LOCAL_UPLOAD_DIR, storageKey);
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, buffer);
  return {
    storageProvider: 'LOCAL',
    storageKey,
    fileUrl: fullPath,
  };
}

export async function getResumeDownloadInfo(resume) {
  if (resume.storageProvider === 'S3') {
    const url = await getSignedUrl(
      getS3Client(),
      new GetObjectCommand({ Bucket: env.AWS_S3_BUCKET, Key: resume.storageKey }),
      { expiresIn: 300 }
    );
    return { mode: 'redirect', url };
  }

  if (resume.storageProvider === 'CLOUDINARY') {
    return { mode: 'redirect', url: resume.fileUrl };
  }

  return { mode: 'file', filePath: resume.fileUrl, fileName: resume.originalFileName };
}

export async function readStoredResumeBuffer({ storageProvider, storageKey, fileUrl }) {
  if (storageProvider === 'S3') {
    const out = await getS3Client().send(new GetObjectCommand({ Bucket: env.AWS_S3_BUCKET, Key: storageKey }));
    const chunks = [];
    for await (const chunk of out.Body) chunks.push(chunk);
    return Buffer.concat(chunks);
  }
  if (storageProvider === 'CLOUDINARY') {
    const res = await fetch(fileUrl);
    if (!res.ok) throw new Error(`Failed to fetch resume from Cloudinary: ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
  return fs.readFile(fileUrl);
}
