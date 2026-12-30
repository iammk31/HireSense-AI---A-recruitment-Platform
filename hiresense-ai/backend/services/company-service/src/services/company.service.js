import crypto from 'node:crypto';
import {
  ApiError,
  DOMAIN_EVENTS,
  createRedisClient,
  publishDomainEvent,
} from '@hiresense/backend-shared';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';

let redisPub;
function getRedisPub() {
  if (!redisPub && env.NODE_ENV !== 'test') {
    redisPub = createRedisClient(env.REDIS_URL, { lazyConnect: true });
  }
  return redisPub;
}

function slugify(name) {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${base || 'company'}-${suffix}`;
}

async function callAuthService(path, method, body, correlationId) {
  const res = await fetch(`${env.AUTH_SERVICE_URL}/api/v1/auth${path}`, {
    method,
    headers: {
      'content-type': 'application/json',
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      'x-correlation-id': correlationId || '',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, data?.message || 'Auth service communication failed', 'AUTH_SYNC_FAILED');
  }
  return data.data;
}

export async function createCompany(userId, input, correlationId) {
  const existingMembership = await prisma.companyMember.findFirst({ where: { userId } });
  if (existingMembership) {
    throw new ApiError(409, 'User already belongs to a company', 'COMPANY_ALREADY_LINKED');
  }

  const company = await prisma.$transaction(async (tx) => {
    const created = await tx.company.create({
      data: {
        name: input.name,
        slug: slugify(input.name),
        industry: input.industry || null,
        size: input.size || null,
        website: input.website || null,
        description: input.description || null,
        ownerUserId: userId,
      },
    });

    await tx.companyMember.create({
      data: {
        companyId: created.id,
        userId,
        role: 'COMPANY_ADMIN',
        permissions: { canManageTeam: true, canManageBilling: true, canManageJobs: true },
      },
    });

    await tx.companySettings.create({
      data: { companyId: created.id },
    });

    return created;
  });

  const authSync = await callAuthService(
    `/internal/users/${userId}/company`,
    'PATCH',
    { companyId: company.id, role: 'COMPANY_ADMIN' },
    correlationId
  );

  return {
    company,
    user: authSync.user,
    accessToken: authSync.accessToken,
  };
}

export async function getCurrentCompany(companyId) {
  if (!companyId) throw new ApiError(400, 'No company associated with account', 'NO_COMPANY');
  const company = await prisma.company.findUnique({
    where: { id: companyId },
    include: { settings: true },
  });
  if (!company) throw new ApiError(404, 'Company not found', 'COMPANY_NOT_FOUND');
  return company;
}

export async function updateCurrentCompany(companyId, input) {
  if (!companyId) throw new ApiError(400, 'No company associated with account', 'NO_COMPANY');
  return prisma.company.update({
    where: { id: companyId },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.industry !== undefined ? { industry: input.industry } : {}),
      ...(input.size !== undefined ? { size: input.size } : {}),
      ...(input.website !== undefined ? { website: input.website || null } : {}),
      ...(input.logoUrl !== undefined ? { logoUrl: input.logoUrl || null } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
    },
  });
}

export async function listMembers(companyId, correlationId) {
  const members = await prisma.companyMember.findMany({
    where: { companyId },
    orderBy: { joinedAt: 'asc' },
  });

  let usersMap = new Map();
  if (members.length > 0) {
    try {
      const users = await callAuthService(
        '/internal/users/batch',
        'POST',
        { userIds: members.map((m) => m.userId) },
        correlationId
      );
      usersMap = new Map(users.map((u) => [u.id, u]));
    } catch {
      // Return member records gracefully if auth lookup is transiently unavailable
    }
  }

  return members.map((m) => ({
    ...m,
    user: usersMap.get(m.userId) || null,
  }));
}

export async function createMemberDirectly(companyId, input, correlationId) {
  if (!companyId) throw new ApiError(400, 'Company context required', 'NO_COMPANY');

  const user = await callAuthService(
    '/internal/users',
    'POST',
    {
      email: input.email,
      password: input.password,
      firstName: input.firstName,
      lastName: input.lastName,
      companyId,
      role: input.role || 'RECRUITER',
    },
    correlationId
  );

  const member = await prisma.companyMember.create({
    data: {
      companyId,
      userId: user.id,
      role: input.role || 'RECRUITER',
      status: 'ACTIVE',
      permissions:
        input.role === 'COMPANY_ADMIN'
          ? { canManageTeam: true, canManageBilling: true, canManageJobs: true }
          : { canManageTeam: false, canManageJobs: true },
    },
  });

  return { ...member, user };
}

export async function updateMemberRole(companyId, memberId, { role, permissions }) {
  const member = await prisma.companyMember.findFirst({ where: { id: memberId, companyId } });
  if (!member) throw new ApiError(404, 'Company member not found', 'MEMBER_NOT_FOUND');

  return prisma.companyMember.update({
    where: { id: memberId },
    data: {
      role,
      ...(permissions ? { permissions } : {}),
    },
  });
}

export async function removeMember(companyId, memberId, actorUserId) {
  const member = await prisma.companyMember.findFirst({ where: { id: memberId, companyId } });
  if (!member) throw new ApiError(404, 'Company member not found', 'MEMBER_NOT_FOUND');
  if (member.userId === actorUserId) {
    throw new ApiError(400, 'You cannot remove yourself from the company', 'CANNOT_REMOVE_SELF');
  }
  await prisma.companyMember.delete({ where: { id: memberId } });
  return { deleted: true };
}

export async function createInvitation(companyId, invitedByUserId, { email, role }, correlationId) {
  const company = await getCurrentCompany(companyId);
  const rawToken = crypto.randomBytes(24).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

  const invitation = await prisma.invitation.create({
    data: {
      companyId,
      email,
      role,
      tokenHash,
      invitedByUserId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  const pub = getRedisPub();
  if (pub) {
    await publishDomainEvent(
      pub,
      DOMAIN_EVENTS.TEAM_INVITATION_CREATED,
      {
        companyId,
        companyName: company.name,
        email,
        role,
        inviteUrl: `${env.FRONTEND_URL}/accept-invitation?token=${rawToken}`,
      },
      correlationId
    ).catch(() => {});
  }

  return {
    ...invitation,
    ...(env.NODE_ENV === 'development' ? { inviteToken: rawToken } : {}),
  };
}

export async function listInvitations(companyId) {
  return prisma.invitation.findMany({
    where: { companyId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function revokeInvitation(companyId, invitationId) {
  const inv = await prisma.invitation.findFirst({ where: { id: invitationId, companyId } });
  if (!inv) throw new ApiError(404, 'Invitation not found', 'INVITATION_NOT_FOUND');

  return prisma.invitation.update({
    where: { id: invitationId },
    data: { status: 'REVOKED' },
  });
}

export async function acceptInvitation(token, userId, userEmail, correlationId) {
  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const invitation = await prisma.invitation.findUnique({ where: { tokenHash } });

  if (!invitation || invitation.status !== 'PENDING' || invitation.expiresAt < new Date()) {
    throw new ApiError(400, 'Invitation is invalid or expired', 'INVALID_INVITATION');
  }

  if (userEmail && invitation.email.toLowerCase() !== userEmail.toLowerCase()) {
    throw new ApiError(403, 'This invitation was issued for a different email address', 'EMAIL_MISMATCH');
  }

  await prisma.$transaction([
    prisma.companyMember.upsert({
      where: { companyId_userId: { companyId: invitation.companyId, userId } },
      update: { role: invitation.role, status: 'ACTIVE' },
      create: { companyId: invitation.companyId, userId, role: invitation.role },
    }),
    prisma.invitation.update({
      where: { id: invitation.id },
      data: { status: 'ACCEPTED' },
    }),
  ]);

  const authSync = await callAuthService(
    `/internal/users/${userId}/company`,
    'PATCH',
    { companyId: invitation.companyId, role: invitation.role },
    correlationId
  );

  return { companyId: invitation.companyId, ...authSync };
}

export async function getSettings(companyId) {
  const settings = await prisma.companySettings.findUnique({ where: { companyId } });
  if (!settings) {
    return prisma.companySettings.create({ data: { companyId } });
  }
  return settings;
}

export async function updateSettings(companyId, input) {
  return prisma.companySettings.upsert({
    where: { companyId },
    update: input,
    create: { companyId, ...input },
  });
}

export async function findCompaniesByIds(companyIds) {
  const uniqueIds = [...new Set((companyIds || []).filter(Boolean))];
  if (uniqueIds.length === 0) return [];
  return prisma.company.findMany({
    where: { id: { in: uniqueIds } },
    select: {
      id: true,
      name: true,
      industry: true,
      size: true,
      website: true,
      description: true,
    },
  });
}

export const DEFAULT_SIDEBAR_CONFIG = {
  hr: {
    DASHBOARD: true,
    JOBS: true,
    CANDIDATES: true,
    RESUME_SCREENING: true,
    ASSESSMENTS: true,
    VIDEO_INTERVIEWS: true,
    AI_INTERVIEWS: true,
    ANALYTICS: true,
  },
  candidate: {
    OPEN_JDS: true,
    APPLIED_JDS: true,
    ASSESSMENTS: true,
    AI_INTERVIEWS: true,
    RESUME: true,
    PROFILE: true,
  },
};

function mergeSidebarConfig(raw) {
  const cfg = raw && typeof raw === 'object' ? raw : {};
  return {
    hr: { ...DEFAULT_SIDEBAR_CONFIG.hr, ...(cfg.hr || {}) },
    candidate: { ...DEFAULT_SIDEBAR_CONFIG.candidate, ...(cfg.candidate || {}) },
  };
}

export async function getSidebarConfig(companyId) {
  let settings = null;
  if (companyId) {
    settings = await getSettings(companyId);
  } else {
    settings = await prisma.companySettings.findFirst({
      orderBy: { updatedAt: 'desc' },
    });
  }
  return mergeSidebarConfig(settings?.sidebarConfig);
}

export async function updateSidebarConfig(companyId, input) {
  if (!companyId) throw new ApiError(400, 'Company context required', 'NO_COMPANY');
  const existing = await getSettings(companyId);
  const current = mergeSidebarConfig(existing.sidebarConfig);
  const nextConfig = {
    hr: { ...current.hr, ...(input.hr || {}) },
    candidate: { ...current.candidate, ...(input.candidate || {}) },
  };

  await prisma.companySettings.upsert({
    where: { companyId },
    update: { sidebarConfig: nextConfig },
    create: { companyId, sidebarConfig: nextConfig },
  });

  return nextConfig;
}
