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

let redisClient;
let jobEmbedQueue;

function getQueue() {
  if (env.NODE_ENV === 'test') return null;
  if (!redisClient) redisClient = createRedisClient(env.REDIS_URL, { lazyConnect: true });
  if (!jobEmbedQueue) jobEmbedQueue = createQueue(QUEUE_NAMES.JOB_EMBED, redisClient);
  return jobEmbedQueue;
}

async function enqueueJobEmbedding(job, correlationId) {
  const queue = getQueue();
  if (!queue) return;

  await queue
    .add(
      'embed-job',
      {
        jobId: job.id,
        companyId: job.companyId,
        title: job.title,
        department: job.department,
        description: job.description,
        minExperienceYears: job.minExperienceYears,
        maxExperienceYears: job.maxExperienceYears,
        skills: job.skills || [],
        requirements: job.requirements || [],
        correlationId,
      },
      { jobId: `job-embed-${job.id}-${Date.now()}` }
    )
    .catch(() => {});

  if (job.status === 'PUBLISHED' && redisClient) {
    await publishDomainEvent(
      redisClient,
      DOMAIN_EVENTS.JOB_PUBLISHED,
      { jobId: job.id, companyId: job.companyId, title: job.title },
      correlationId
    ).catch(() => {});
  }
}

export async function createJob(companyId, userId, input, correlationId) {
  if (!companyId) throw new ApiError(400, 'Company profile is required to create jobs', 'NO_COMPANY');

  const job = await prisma.job.create({
    data: {
      companyId,
      createdByUserId: userId,
      title: input.title,
      department: input.department,
      description: input.description,
      employmentType: input.employmentType,
      workMode: input.workMode,
      location: input.location,
      minExperienceYears: input.minExperienceYears,
      maxExperienceYears: input.maxExperienceYears ?? null,
      salaryRange: input.salaryRange ?? undefined,
      status: input.status,
      publishedAt: input.status === 'PUBLISHED' ? new Date() : null,
      skills: {
        create: input.skills.map((s) => ({
          skillName: s.skillName,
          normalizedName: s.skillName.toLowerCase().trim(),
          isRequired: s.isRequired,
          weight: s.weight,
        })),
      },
      requirements: {
        create: input.requirements,
      },
    },
    include: { skills: true, requirements: true },
  });

  if (job.status === 'PUBLISHED') {
    await enqueueJobEmbedding(job, correlationId);
  }

  return job;
}

export async function listJobs(companyId, query = {}) {
  const { page, limit, skip } = parsePagination(query);
  const where = {
    companyId,
    ...(query.status ? { status: query.status } : {}),
    ...(query.department ? { department: { contains: query.department, mode: 'insensitive' } } : {}),
    ...(query.employmentType ? { employmentType: query.employmentType } : {}),
    ...(query.search
      ? {
          OR: [
            { title: { contains: query.search, mode: 'insensitive' } },
            { department: { contains: query.search, mode: 'insensitive' } },
            { location: { contains: query.search, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.job.findMany({
      where,
      include: { skills: true },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.job.count({ where }),
  ]);

  return {
    items,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  };
}

export async function getJobById(companyId, jobId) {
  const job = await prisma.job.findFirst({
    where: { id: jobId, ...(companyId ? { companyId } : {}) },
    include: { skills: true, requirements: true },
  });
  if (!job) throw new ApiError(404, 'Job not found', 'JOB_NOT_FOUND');
  return job;
}

export async function updateJob(companyId, jobId, input, correlationId) {
  const existing = await getJobById(companyId, jobId);

  const updated = await prisma.$transaction(async (tx) => {
    if (input.skills) {
      await tx.jobSkill.deleteMany({ where: { jobId } });
    }
    if (input.requirements) {
      await tx.jobRequirement.deleteMany({ where: { jobId } });
    }

    return tx.job.update({
      where: { id: jobId },
      data: {
        ...(input.title !== undefined ? { title: input.title } : {}),
        ...(input.department !== undefined ? { department: input.department } : {}),
        ...(input.description !== undefined ? { description: input.description } : {}),
        ...(input.employmentType !== undefined ? { employmentType: input.employmentType } : {}),
        ...(input.workMode !== undefined ? { workMode: input.workMode } : {}),
        ...(input.location !== undefined ? { location: input.location } : {}),
        ...(input.minExperienceYears !== undefined ? { minExperienceYears: input.minExperienceYears } : {}),
        ...(input.maxExperienceYears !== undefined ? { maxExperienceYears: input.maxExperienceYears } : {}),
        ...(input.salaryRange !== undefined ? { salaryRange: input.salaryRange } : {}),
        ...(input.status !== undefined
          ? {
              status: input.status,
              publishedAt: input.status === 'PUBLISHED' && !existing.publishedAt ? new Date() : existing.publishedAt,
              closedAt: input.status === 'CLOSED' ? new Date() : null,
            }
          : {}),
        ...(input.skills
          ? {
              skills: {
                create: input.skills.map((s) => ({
                  skillName: s.skillName,
                  normalizedName: s.skillName.toLowerCase().trim(),
                  isRequired: s.isRequired,
                  weight: s.weight,
                })),
              },
            }
          : {}),
        ...(input.requirements ? { requirements: { create: input.requirements } } : {}),
      },
      include: { skills: true, requirements: true },
    });
  });

  if (updated.status === 'PUBLISHED') {
    await enqueueJobEmbedding(updated, correlationId);
  }
  return updated;
}

export async function updateJobStatus(companyId, jobId, status, correlationId) {
  const existing = await getJobById(companyId, jobId);
  const updated = await prisma.job.update({
    where: { id: jobId },
    data: {
      status,
      publishedAt: status === 'PUBLISHED' && !existing.publishedAt ? new Date() : existing.publishedAt,
      closedAt: status === 'CLOSED' ? new Date() : null,
    },
    include: { skills: true, requirements: true },
  });

  if (status === 'PUBLISHED') {
    await enqueueJobEmbedding(updated, correlationId);
  }
  return updated;
}

export async function deleteJob(companyId, jobId) {
  await getJobById(companyId, jobId);
  await prisma.job.delete({ where: { id: jobId } });
  return { deleted: true };
}

export async function generateAiJobDescription(input, correlationId) {
  const res = await fetch(`${env.AI_RESUME_SERVICE_URL}/api/v1/ai/resumes/internal/generate-jd`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      'x-correlation-id': correlationId || '',
    },
    body: JSON.stringify(input),
  });

  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, payload?.message || 'Failed to generate AI job description', 'AI_JD_FAILED');
  }
  return payload.data;
}

export async function incrementApplicantsCount(jobId, delta = 1) {
  return prisma.job.update({
    where: { id: jobId },
    data: { applicantsCount: { increment: delta } },
  });
}

export async function getJobStatsForCompany(companyId) {
  const [totalJobs, publishedJobs, draftJobs, closedJobs, recentJobs, byCreatorRaw, pubByCreatorRaw] =
    await Promise.all([
      prisma.job.count({ where: { companyId } }),
      prisma.job.count({ where: { companyId, status: 'PUBLISHED' } }),
      prisma.job.count({ where: { companyId, status: 'DRAFT' } }),
      prisma.job.count({ where: { companyId, status: 'CLOSED' } }),
      prisma.job.findMany({
        where: { companyId },
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          createdByUserId: true,
          title: true,
          department: true,
          status: true,
          workMode: true,
          employmentType: true,
          applicantsCount: true,
          location: true,
          createdAt: true,
        },
      }),
      prisma.job.groupBy({
        by: ['createdByUserId'],
        where: { companyId },
        _count: { id: true },
        _sum: { applicantsCount: true },
      }),
      prisma.job.groupBy({
        by: ['createdByUserId'],
        where: { companyId, status: 'PUBLISHED' },
        _count: { id: true },
      }),
    ]);

  const pubMap = new Map(pubByCreatorRaw.map((r) => [r.createdByUserId, r._count.id]));
  const byCreator = byCreatorRaw.map((r) => ({
    userId: r.createdByUserId,
    jobsCreated: r._count.id,
    publishedJobs: pubMap.get(r.createdByUserId) || 0,
    totalApplicants: r._sum.applicantsCount || 0,
  }));

  return { totalJobs, publishedJobs, draftJobs, closedJobs, recentJobs, byCreator };
}

async function fetchCompaniesMap(companyIds, correlationId) {
  const uniqueIds = [...new Set((companyIds || []).filter(Boolean))];
  if (uniqueIds.length === 0) return new Map();
  try {
    const res = await fetch(`${env.COMPANY_SERVICE_URL}/api/v1/companies/internal/batch`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
        'x-correlation-id': correlationId || '',
      },
      body: JSON.stringify({ companyIds: uniqueIds }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return new Map();
    const json = await res.json();
    return new Map((json.data || []).map((c) => [c.id, c]));
  } catch {
    return new Map();
  }
}

export async function listPortalJobs(query = {}, correlationId) {
  const { page, limit, skip } = parsePagination(query);
  const where = {
    status: 'PUBLISHED',
    ...(query.workMode ? { workMode: query.workMode } : {}),
    ...(query.employmentType ? { employmentType: query.employmentType } : {}),
    ...(query.department ? { department: { contains: query.department, mode: 'insensitive' } } : {}),
    ...(query.location ? { location: { contains: query.location, mode: 'insensitive' } } : {}),
    ...(query.search
      ? {
          OR: [
            { title: { contains: query.search, mode: 'insensitive' } },
            { department: { contains: query.search, mode: 'insensitive' } },
            { location: { contains: query.search, mode: 'insensitive' } },
            { description: { contains: query.search, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.job.findMany({
      where,
      include: { skills: true, requirements: true },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      skip,
      take: limit,
    }),
    prisma.job.count({ where }),
  ]);

  const companiesMap = await fetchCompaniesMap(
    items.map((j) => j.companyId),
    correlationId
  );

  return {
    items: items.map((j) => ({
      ...j,
      company: companiesMap.get(j.companyId) || null,
    })),
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  };
}

export async function getPortalJobById(jobId, correlationId) {
  const job = await prisma.job.findFirst({
    where: { id: jobId, status: 'PUBLISHED' },
    include: { skills: true, requirements: true },
  });
  if (!job) throw new ApiError(404, 'Published job not found', 'JOB_NOT_FOUND');

  const companiesMap = await fetchCompaniesMap([job.companyId], correlationId);
  return {
    ...job,
    company: companiesMap.get(job.companyId) || null,
  };
}

export async function findJobsByIds(jobIds, correlationId) {
  const uniqueIds = [...new Set((jobIds || []).filter(Boolean))];
  if (uniqueIds.length === 0) return [];
  const jobs = await prisma.job.findMany({
    where: { id: { in: uniqueIds } },
    include: { skills: true },
  });
  const companiesMap = await fetchCompaniesMap(
    jobs.map((j) => j.companyId),
    correlationId
  );
  return jobs.map((j) => ({
    ...j,
    company: companiesMap.get(j.companyId) || null,
  }));
}
