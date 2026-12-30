import crypto from 'node:crypto';
import path from 'node:path';
import {
  ApiError,
  QUEUE_NAMES,
  DOMAIN_EVENTS,
  createRedisClient,
  createQueue,
  publishDomainEvent,
  parsePagination,
} from '@hiresense/backend-shared';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import { uploadResumeFile, readStoredResumeBuffer } from './storage.service.js';

const PORTAL_COMPANY_ID = '00000000-0000-0000-0000-000000000000';

let redisClient;
let resumeProcessQueue;

function getResumeQueue() {
  if (env.NODE_ENV === 'test') return null;
  if (!redisClient) redisClient = createRedisClient(env.REDIS_URL, { lazyConnect: true });
  if (!resumeProcessQueue) resumeProcessQueue = createQueue(QUEUE_NAMES.RESUME_PROCESS, redisClient);
  return resumeProcessQueue;
}

function derivePlaceholderName(originalName) {
  return path.parse(originalName).name.replace(/[_-]+/g, ' ').trim() || 'Pending Candidate';
}

async function fetchJobsMap(jobIds, correlationId) {
  const uniqueIds = [...new Set((jobIds || []).filter(Boolean))];
  if (uniqueIds.length === 0) return new Map();
  try {
    const res = await fetch(`${env.JOB_SERVICE_URL}/api/v1/jobs/internal/batch`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
        'x-correlation-id': correlationId || '',
      },
      body: JSON.stringify({ jobIds: uniqueIds }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return new Map();
    const json = await res.json();
    return new Map((json.data || []).map((j) => [j.id, j]));
  } catch {
    return new Map();
  }
}

export async function listCandidates(companyId, query = {}) {
  const { page, limit, skip } = parsePagination(query);
  const where = {
    companyId,
    deletedAt: null,
    ...(query.search
      ? {
          OR: [
            { fullName: { contains: query.search, mode: 'insensitive' } },
            { email: { contains: query.search, mode: 'insensitive' } },
            { currentTitle: { contains: query.search, mode: 'insensitive' } },
          ],
        }
      : {}),
    ...(query.status || query.jobId
      ? {
          applications: {
            some: {
              ...(query.status ? { status: query.status } : {}),
              ...(query.jobId ? { jobId: query.jobId } : {}),
            },
          },
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.candidate.findMany({
      where,
      include: {
        resumes: { orderBy: { createdAt: 'desc' }, take: 1 },
        applications: { orderBy: { updatedAt: 'desc' } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.candidate.count({ where }),
  ]);

  const jobIds = items.flatMap((c) => c.applications.map((a) => a.jobId));
  const jobsMap = await fetchJobsMap(jobIds);

  return {
    items: items.map((c) => ({
      ...c,
      applications: c.applications.map((a) => ({ ...a, job: jobsMap.get(a.jobId) || null })),
    })),
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  };
}

export async function getCandidateDetail(companyId, candidateId) {
  const candidate = await prisma.candidate.findFirst({
    where: { id: candidateId, companyId, deletedAt: null },
    include: {
      resumes: { orderBy: { createdAt: 'desc' } },
      applications: {
        include: { statusHistory: { orderBy: { createdAt: 'desc' } } },
        orderBy: { createdAt: 'desc' },
      },
      activities: { orderBy: { createdAt: 'desc' }, take: 30 },
    },
  });
  if (!candidate) throw new ApiError(404, 'Candidate not found', 'CANDIDATE_NOT_FOUND');

  const jobsMap = await fetchJobsMap(candidate.applications.map((a) => a.jobId));
  return {
    ...candidate,
    applications: candidate.applications.map((a) => ({ ...a, job: jobsMap.get(a.jobId) || null })),
  };
}

export async function updateCandidate(companyId, candidateId, input) {
  await getCandidateDetail(companyId, candidateId);
  return prisma.candidate.update({
    where: { id: candidateId },
    data: {
      ...(input.fullName !== undefined ? { fullName: input.fullName } : {}),
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
      ...(input.location !== undefined ? { location: input.location } : {}),
      ...(input.currentTitle !== undefined ? { currentTitle: input.currentTitle } : {}),
      ...(input.totalExperienceYears !== undefined ? { totalExperienceYears: input.totalExperienceYears } : {}),
      ...(input.linkedinUrl !== undefined ? { linkedinUrl: input.linkedinUrl || null } : {}),
      ...(input.githubUrl !== undefined ? { githubUrl: input.githubUrl || null } : {}),
      ...(input.portfolioUrl !== undefined ? { portfolioUrl: input.portfolioUrl || null } : {}),
    },
  });
}

export async function softDeleteCandidate(companyId, candidateId, actorUserId) {
  await getCandidateDetail(companyId, candidateId);
  await prisma.$transaction([
    prisma.candidate.update({
      where: { id: candidateId },
      data: { deletedAt: new Date() },
    }),
    prisma.candidateActivity.create({
      data: {
        companyId,
        candidateId,
        actorUserId,
        actionType: 'CANDIDATE_DELETED',
        metadata: { reason: 'GDPR retention/deletion request' },
      },
    }),
  ]);
  return { deleted: true };
}

export async function uploadAndQueueResumes({ companyId, userId, jobId, files, correlationId }) {
  if (!companyId) throw new ApiError(400, 'Company profile is required', 'NO_COMPANY');
  if (!jobId) throw new ApiError(400, 'jobId is required for resume screening upload', 'JOB_ID_REQUIRED');
  if (!files || files.length === 0) throw new ApiError(400, 'At least one resume file is required', 'NO_FILES');

  const queue = getResumeQueue();
  const uploadedResults = [];

  for (const file of files) {
    const checksumSha256 = crypto.createHash('sha256').update(file.buffer).digest('hex');
    const storageInfo = await uploadResumeFile({
      companyId,
      originalName: file.originalname,
      mimeType: file.mimetype,
      buffer: file.buffer,
    });

    const placeholderEmail = `pending+${checksumSha256.slice(0, 12)}@upload.hiresense.local`;
    const candidateName = derivePlaceholderName(file.originalname);

    const record = await prisma.$transaction(async (tx) => {
      const candidate = await tx.candidate.upsert({
        where: { companyId_email: { companyId, email: placeholderEmail } },
        update: { deletedAt: null },
        create: {
          companyId,
          fullName: candidateName,
          email: placeholderEmail,
          source: 'UPLOAD',
        },
      });

      const resume = await tx.resume.create({
        data: {
          companyId,
          candidateId: candidate.id,
          originalFileName: file.originalname,
          mimeType: file.mimetype,
          fileSizeBytes: file.size,
          storageProvider: storageInfo.storageProvider,
          storageKey: storageInfo.storageKey,
          fileUrl: storageInfo.fileUrl,
          checksumSha256,
          parsingStatus: 'PENDING',
        },
      });

      const application = await tx.application.upsert({
        where: { jobId_candidateId: { jobId, candidateId: candidate.id } },
        update: { resumeId: resume.id, status: 'SCREENING' },
        create: {
          companyId,
          jobId,
          candidateId: candidate.id,
          resumeId: resume.id,
          status: 'SCREENING',
        },
      });

      await tx.candidateActivity.create({
        data: {
          companyId,
          candidateId: candidate.id,
          actorUserId: userId,
          actionType: 'RESUME_UPLOADED',
          metadata: { resumeId: resume.id, jobId, fileName: file.originalname },
        },
      });

      return { candidate, resume, application };
    });

    const idempotencyKey = `${record.resume.id}:${jobId}:${checksumSha256}`;
    if (queue) {
      await queue
        .add(
          'process-resume',
          {
            companyId,
            jobId,
            candidateId: record.candidate.id,
            resumeId: record.resume.id,
            applicationId: record.application.id,
            storageProvider: storageInfo.storageProvider,
            storageKey: storageInfo.storageKey,
            fileUrl: storageInfo.fileUrl,
            mimeType: file.mimetype,
            originalFileName: file.originalname,
            idempotencyKey,
            uploadedByUserId: userId,
            correlationId,
          },
          { jobId: idempotencyKey }
        )
        .catch(() => {});
    }

    // Increment applicant counter on job-service (best effort)
    fetch(`${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${jobId}/increment-applicants`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
        'x-correlation-id': correlationId || '',
      },
      body: JSON.stringify({ delta: 1 }),
    }).catch(() => {});

    uploadedResults.push(record);
  }

  return {
    uploadedCount: uploadedResults.length,
    items: uploadedResults,
  };
}

export async function getResumeDownload(companyId, candidateId, resumeId) {
  const resume = await prisma.resume.findFirst({
    where: { id: resumeId, candidateId, companyId },
  });
  if (!resume) throw new ApiError(404, 'Resume not found', 'RESUME_NOT_FOUND');

  try {
    const buffer = await readStoredResumeBuffer(resume);
    return {
      buffer,
      mimeType: resume.mimeType || 'application/pdf',
      fileName: resume.originalFileName || 'resume.pdf',
    };
  } catch (err) {
    throw new ApiError(
      404,
      `Resume file could not be loaded: ${err.message}`,
      'RESUME_FILE_NOT_FOUND'
    );
  }
}

export async function updateApplicationStatus(companyId, applicationId, userId, input, correlationId) {
  const application = await prisma.application.findFirst({
    where: { id: applicationId, companyId },
    include: { candidate: true },
  });
  if (!application) throw new ApiError(404, 'Application not found', 'APPLICATION_NOT_FOUND');

  const updated = await prisma.$transaction(async (tx) => {
    const appRecord = await tx.application.update({
      where: { id: applicationId },
      data: {
        status: input.status,
        reviewedByUserId: userId,
        ...(input.recruiterNotes !== undefined ? { recruiterNotes: input.recruiterNotes } : {}),
      },
    });

    await tx.applicationStatusHistory.create({
      data: {
        companyId,
        applicationId,
        fromStatus: application.status,
        toStatus: input.status,
        changedByUserId: userId,
        reason: input.reason || null,
      },
    });

    await tx.candidateActivity.create({
      data: {
        companyId,
        candidateId: application.candidateId,
        actorUserId: userId,
        actionType: 'APPLICATION_STATUS_CHANGED',
        metadata: {
          applicationId,
          jobId: application.jobId,
          fromStatus: application.status,
          toStatus: input.status,
          reason: input.reason || null,
        },
      },
    });

    return appRecord;
  });

  if (redisClient) {
    await publishDomainEvent(
      redisClient,
      DOMAIN_EVENTS.CANDIDATE_STATUS_CHANGED,
      {
        companyId,
        userId,
        candidateId: application.candidateId,
        candidateName: application.candidate.fullName,
        jobId: application.jobId,
        fromStatus: application.status,
        toStatus: input.status,
      },
      correlationId
    ).catch(() => {});
  }

  return updated;
}

export async function getCandidateActivity(companyId, candidateId) {
  await getCandidateDetail(companyId, candidateId);
  return prisma.candidateActivity.findMany({
    where: { companyId, candidateId },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
}

export async function syncParsedResumeFromAi(resumeId, payload) {
  const resume = await prisma.resume.findUnique({
    where: { id: resumeId },
    include: { candidate: true },
  });
  if (!resume) throw new ApiError(404, 'Resume not found', 'RESUME_NOT_FOUND');

  await prisma.$transaction(async (tx) => {
    await tx.resume.update({
      where: { id: resumeId },
      data: { parsingStatus: payload.parsingStatus || 'COMPLETED' },
    });

    if (payload.profile) {
      const p = payload.profile;
      const updateData = {};
      if (p.fullName) updateData.fullName = p.fullName;
      if (p.phone) updateData.phone = p.phone;
      if (p.location) updateData.location = p.location;
      if (p.currentTitle) updateData.currentTitle = p.currentTitle;
      if (typeof p.totalExperienceYears === 'number') {
        updateData.totalExperienceYears = p.totalExperienceYears;
      }

      // Only replace placeholder email if the extracted email doesn't collide in the tenant
      if (p.email && resume.candidate.email.endsWith('@upload.hiresense.local')) {
        const collision = await tx.candidate.findUnique({
          where: { companyId_email: { companyId: resume.companyId, email: p.email.toLowerCase() } },
        });
        if (!collision) {
          updateData.email = p.email.toLowerCase();
        }
      }

      if (Object.keys(updateData).length > 0) {
        await tx.candidate.update({
          where: { id: resume.candidateId },
          data: updateData,
        });
      }
    }

    if (payload.jobId && typeof payload.aiMatchScore === 'number') {
      await tx.application.updateMany({
        where: { jobId: payload.jobId, candidateId: resume.candidateId },
        data: { aiMatchScore: payload.aiMatchScore },
      });
    }
  });

  return { synced: true };
}

export async function getInternalStats(companyId) {
  const [
    totalCandidates,
    totalApplications,
    shortlistedCount,
    statusCounts,
    recentCandidates,
    resumesProcessed,
    resumesPending,
    resumesFailed,
  ] = await Promise.all([
    prisma.candidate.count({ where: { companyId, deletedAt: null } }),
    prisma.application.count({ where: { companyId } }),
    prisma.application.count({ where: { companyId, status: 'SHORTLISTED' } }),
    prisma.application.groupBy({
      by: ['status'],
      where: { companyId },
      _count: { status: true },
    }),
    prisma.candidate.findMany({
      where: { companyId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        applications: {
          take: 1,
          orderBy: { updatedAt: 'desc' },
          include: { resume: { select: { parsingStatus: true, originalFileName: true } } },
        },
        resumes: {
          take: 1,
          orderBy: { createdAt: 'desc' },
          select: { parsingStatus: true, originalFileName: true },
        },
      },
    }),
    prisma.resume.count({ where: { companyId, parsingStatus: 'COMPLETED' } }),
    prisma.resume.count({ where: { companyId, parsingStatus: { in: ['PENDING', 'PROCESSING'] } } }),
    prisma.resume.count({ where: { companyId, parsingStatus: 'FAILED' } }),
  ]);

  const recentActivities = await prisma.candidateActivity.findMany({
    where: { companyId },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  return {
    totalCandidates,
    totalApplications,
    shortlistedCount,
    resumesProcessed,
    resumesPending,
    resumesFailed,
    pipelineBreakdown: statusCounts.map((s) => ({ status: s.status, count: s._count.status })),
    recentCandidates,
    recentActivities,
  };
}

export async function getInternalCandidate(candidateId) {
  const candidate = await prisma.candidate.findUnique({
    where: { id: candidateId },
    select: {
      id: true,
      companyId: true,
      userId: true,
      email: true,
      fullName: true,
      phone: true,
      currentTitle: true,
    },
  });
  if (!candidate) throw new ApiError(404, 'Candidate not found', 'CANDIDATE_NOT_FOUND');
  return candidate;
}

export async function getInternalResumeFile(resumeId) {
  const resume = await prisma.resume.findUnique({ where: { id: resumeId } });
  if (!resume) throw new ApiError(404, 'Resume not found', 'RESUME_NOT_FOUND');
  const buffer = await readStoredResumeBuffer(resume);
  return { buffer, mimeType: resume.mimeType, originalFileName: resume.originalFileName };
}

export async function getInternalPortalResumeFile(userId) {
  const profile = await prisma.candidatePortalProfile.findUnique({ where: { userId } });
  if (!profile || !profile.fileUrl) {
    throw new ApiError(404, 'Portal resume not found', 'RESUME_NOT_FOUND');
  }
  const buffer = await readStoredResumeBuffer(profile);
  return {
    buffer,
    mimeType: profile.mimeType || 'application/pdf',
    originalFileName: profile.originalFileName || 'resume.pdf',
  };
}

export async function getPortalProfile(userId, email) {
  if (!userId) throw new ApiError(401, 'Authentication required', 'UNAUTHORIZED');
  let profile = await prisma.candidatePortalProfile.findUnique({ where: { userId } });
  if (!profile) {
    const defaultName = (email || 'Candidate').split('@')[0].replace(/[._-]+/g, ' ').trim() || 'Candidate';
    profile = await prisma.candidatePortalProfile.create({
      data: {
        userId,
        email: email || `${userId}@candidate.local`,
        fullName: defaultName,
        parsingStatus: 'PENDING',
      },
    });
  }
  return profile;
}

export async function updatePortalProfile(userId, email, input) {
  await getPortalProfile(userId, email);
  return prisma.candidatePortalProfile.update({
    where: { userId },
    data: {
      ...(input.fullName !== undefined ? { fullName: input.fullName } : {}),
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
      ...(input.location !== undefined ? { location: input.location } : {}),
      ...(input.currentTitle !== undefined ? { currentTitle: input.currentTitle } : {}),
      ...(input.totalExperienceYears !== undefined ? { totalExperienceYears: input.totalExperienceYears } : {}),
      ...(input.linkedinUrl !== undefined ? { linkedinUrl: input.linkedinUrl || null } : {}),
      ...(input.githubUrl !== undefined ? { githubUrl: input.githubUrl || null } : {}),
      ...(input.portfolioUrl !== undefined ? { portfolioUrl: input.portfolioUrl || null } : {}),
    },
  });
}

export async function uploadPortalResume({ userId, email, file, correlationId }) {
  if (!userId) throw new ApiError(401, 'Authentication required', 'UNAUTHORIZED');
  if (!file) throw new ApiError(400, 'Resume file is required', 'NO_FILES');

  const profile = await getPortalProfile(userId, email);
  const checksumSha256 = crypto.createHash('sha256').update(file.buffer).digest('hex');
  const storageInfo = await uploadResumeFile({
    companyId: 'portal',
    originalName: file.originalname,
    mimeType: file.mimetype,
    buffer: file.buffer,
  });

  const resumeId = crypto.randomUUID();
  const updated = await prisma.candidatePortalProfile.update({
    where: { userId },
    data: {
      latestResumeId: resumeId,
      originalFileName: file.originalname,
      mimeType: file.mimetype,
      fileSizeBytes: file.size,
      storageProvider: storageInfo.storageProvider,
      storageKey: storageInfo.storageKey,
      fileUrl: storageInfo.fileUrl,
      checksumSha256,
      parsingStatus: 'PROCESSING',
    },
  });

  const queue = getResumeQueue();
  const idempotencyKey = `portal:${userId}:${resumeId}:${checksumSha256}`;
  if (queue) {
    await queue
      .add(
        'process-resume',
        {
          isPortalProfile: true,
          portalUserId: userId,
          companyId: PORTAL_COMPANY_ID,
          jobId: null,
          candidateId: profile.id,
          resumeId,
          storageProvider: storageInfo.storageProvider,
          storageKey: storageInfo.storageKey,
          fileUrl: storageInfo.fileUrl,
          mimeType: file.mimetype,
          originalFileName: file.originalname,
          idempotencyKey,
          uploadedByUserId: userId,
          correlationId,
        },
        { jobId: idempotencyKey }
      )
      .catch(() => {});
  }

  return updated;
}

export async function syncParsedPortalProfile(userId, payload) {
  const existing = await prisma.candidatePortalProfile.findUnique({ where: { userId } });
  if (!existing) throw new ApiError(404, 'Portal profile not found', 'PROFILE_NOT_FOUND');

  const p = payload.profile || {};
  return prisma.candidatePortalProfile.update({
    where: { userId },
    data: {
      parsingStatus: payload.parsingStatus || 'COMPLETED',
      ...(payload.extractionMethod !== undefined ? { extractionMethod: payload.extractionMethod } : {}),
      ...(payload.rawText !== undefined ? { rawOcrText: payload.rawText } : {}),
      ...(p.summary !== undefined ? { aiSummary: p.summary } : {}),
      ...(payload.profile ? { extractedProfile: payload.profile } : {}),
      ...(p.fullName ? { fullName: p.fullName } : {}),
      ...(p.phone ? { phone: p.phone } : {}),
      ...(p.location ? { location: p.location } : {}),
      ...(p.currentTitle ? { currentTitle: p.currentTitle } : {}),
      ...(typeof p.totalExperienceYears === 'number' ? { totalExperienceYears: p.totalExperienceYears } : {}),
    },
  });
}

export async function getPortalResumeDownload(userId) {
  const profile = await prisma.candidatePortalProfile.findUnique({ where: { userId } });
  if (!profile || !profile.fileUrl) {
    throw new ApiError(404, 'No resume uploaded yet', 'RESUME_NOT_FOUND');
  }

  try {
    const buffer = await readStoredResumeBuffer(profile);
    return {
      buffer,
      mimeType: profile.mimeType || 'application/pdf',
      fileName: profile.originalFileName || 'resume.pdf',
    };
  } catch (err) {
    throw new ApiError(
      404,
      `Resume file could not be loaded: ${err.message}`,
      'RESUME_FILE_NOT_FOUND'
    );
  }
}

export async function applyToJob({ userId, email, jobId, file, correlationId }) {
  if (!userId) throw new ApiError(401, 'Authentication required', 'UNAUTHORIZED');

  const jobRes = await fetch(`${env.JOB_SERVICE_URL}/api/v1/jobs/portal/${jobId}`, {
    headers: {
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      'x-correlation-id': correlationId || '',
    },
    signal: AbortSignal.timeout(5000),
  });
  if (!jobRes.ok) {
    throw new ApiError(404, 'Published job not found', 'JOB_NOT_FOUND');
  }
  const jobJson = await jobRes.json();
  const job = jobJson.data;
  const companyId = job.companyId;

  const profile = await getPortalProfile(userId, email);

  let fileBuffer;
  let originalName;
  let mimeType;
  let fileSizeBytes;

  if (file) {
    fileBuffer = file.buffer;
    originalName = file.originalname;
    mimeType = file.mimetype;
    fileSizeBytes = file.size;
  } else if (profile.fileUrl) {
    fileBuffer = await readStoredResumeBuffer(profile);
    originalName = profile.originalFileName || 'resume.pdf';
    mimeType = profile.mimeType || 'application/pdf';
    fileSizeBytes = profile.fileSizeBytes || fileBuffer.length;
  } else {
    throw new ApiError(400, 'Please upload your resume before applying for this job', 'RESUME_REQUIRED');
  }

  const checksumSha256 = crypto.createHash('sha256').update(fileBuffer).digest('hex');
  const storageInfo = await uploadResumeFile({
    companyId,
    originalName,
    mimeType,
    buffer: fileBuffer,
  });

  const candidateEmail = (email || profile.email).toLowerCase();

  const existingCandidate = await prisma.candidate.findUnique({
    where: { companyId_email: { companyId, email: candidateEmail } },
  });

  if (existingCandidate) {
    const existingApp = await prisma.application.findUnique({
      where: { jobId_candidateId: { jobId, candidateId: existingCandidate.id } },
    });
    if (existingApp) {
      throw new ApiError(409, 'You have already applied to this position', 'ALREADY_APPLIED');
    }
  }

  const record = await prisma.$transaction(async (tx) => {
    const candidate = await tx.candidate.upsert({
      where: { companyId_email: { companyId, email: candidateEmail } },
      update: {
        deletedAt: null,
        userId,
        fullName: profile.fullName || candidateEmail.split('@')[0],
        phone: profile.phone,
        location: profile.location,
        currentTitle: profile.currentTitle,
        totalExperienceYears: profile.totalExperienceYears,
        linkedinUrl: profile.linkedinUrl,
        githubUrl: profile.githubUrl,
        portfolioUrl: profile.portfolioUrl,
        source: 'PORTAL',
      },
      create: {
        companyId,
        userId,
        fullName: profile.fullName || candidateEmail.split('@')[0],
        email: candidateEmail,
        phone: profile.phone,
        location: profile.location,
        currentTitle: profile.currentTitle,
        totalExperienceYears: profile.totalExperienceYears,
        linkedinUrl: profile.linkedinUrl,
        githubUrl: profile.githubUrl,
        portfolioUrl: profile.portfolioUrl,
        source: 'PORTAL',
      },
    });

    const resume = await tx.resume.create({
      data: {
        companyId,
        candidateId: candidate.id,
        originalFileName: originalName,
        mimeType,
        fileSizeBytes,
        storageProvider: storageInfo.storageProvider,
        storageKey: storageInfo.storageKey,
        fileUrl: storageInfo.fileUrl,
        checksumSha256,
        parsingStatus: 'PENDING',
      },
    });

    const application = await tx.application.create({
      data: {
        companyId,
        jobId,
        candidateId: candidate.id,
        resumeId: resume.id,
        status: 'APPLIED',
      },
    });

    await tx.applicationStatusHistory.create({
      data: {
        companyId,
        applicationId: application.id,
        fromStatus: null,
        toStatus: 'APPLIED',
        changedByUserId: userId,
        reason: 'Candidate applied via Candidate Portal',
      },
    });

    await tx.candidateActivity.create({
      data: {
        companyId,
        candidateId: candidate.id,
        actorUserId: userId,
        actionType: 'PORTAL_APPLIED',
        metadata: { jobId, jobTitle: job.title, resumeId: resume.id },
      },
    });

    return { candidate, resume, application };
  });

  // If candidate uploaded a brand-new resume inline, also refresh their portal profile
  if (file) {
    await prisma.candidatePortalProfile.update({
      where: { userId },
      data: {
        latestResumeId: record.resume.id,
        originalFileName: originalName,
        mimeType,
        fileSizeBytes,
        storageProvider: storageInfo.storageProvider,
        storageKey: storageInfo.storageKey,
        fileUrl: storageInfo.fileUrl,
        checksumSha256,
        parsingStatus: 'PROCESSING',
      },
    });
  }

  const queue = getResumeQueue();
  const idempotencyKey = `${record.resume.id}:${jobId}:${checksumSha256}`;
  if (queue) {
    await queue
      .add(
        'process-resume',
        {
          companyId,
          jobId,
          candidateId: record.candidate.id,
          resumeId: record.resume.id,
          applicationId: record.application.id,
          portalUserId: userId,
          storageProvider: storageInfo.storageProvider,
          storageKey: storageInfo.storageKey,
          fileUrl: storageInfo.fileUrl,
          mimeType,
          originalFileName: originalName,
          idempotencyKey,
          uploadedByUserId: userId,
          correlationId,
        },
        { jobId: idempotencyKey }
      )
      .catch(() => {});
  }

  fetch(`${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${jobId}/increment-applicants`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      'x-correlation-id': correlationId || '',
    },
    body: JSON.stringify({ delta: 1 }),
  }).catch(() => {});

  return {
    ...record.application,
    job,
  };
}

export async function listPortalApplications(userId, email, correlationId) {
  if (!userId) throw new ApiError(401, 'Authentication required', 'UNAUTHORIZED');
  const candidates = await prisma.candidate.findMany({
    where: {
      deletedAt: null,
      OR: [{ userId }, ...(email ? [{ email: email.toLowerCase() }] : [])],
    },
    include: {
      applications: {
        include: {
          resume: true,
          statusHistory: { orderBy: { createdAt: 'desc' } },
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  const allApps = candidates.flatMap((c) =>
    c.applications.map((app) => ({ ...app, candidateName: c.fullName, candidateEmail: c.email }))
  );

  const jobIds = [...new Set(allApps.map((a) => a.jobId))];
  let jobsMap = new Map();
  if (jobIds.length > 0) {
    try {
      const res = await fetch(`${env.JOB_SERVICE_URL}/api/v1/jobs/internal/batch`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
          'x-correlation-id': correlationId || '',
        },
        body: JSON.stringify({ jobIds }),
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const json = await res.json();
        jobsMap = new Map((json.data || []).map((j) => [j.id, j]));
      }
    } catch {
      // ignore enrichment error
    }
  }

  return allApps
    .map((app) => ({
      ...app,
      job: jobsMap.get(app.jobId) || null,
    }))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
