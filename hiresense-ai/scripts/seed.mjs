import crypto from 'node:crypto';
import path from 'node:path';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { withPostgresSchema } from '../backend/shared/src/config/envValidator.js';
import { PrismaClient as AuthPrisma } from '../backend/services/auth-service/src/generated/prisma/index.js';
import { PrismaClient as CompanyPrisma } from '../backend/services/company-service/src/generated/prisma/index.js';
import { PrismaClient as JobPrisma } from '../backend/services/job-service/src/generated/prisma/index.js';

const rootDir = path.resolve(import.meta.dirname, '..');
dotenv.config({ path: path.join(rootDir, 'backend', '.env') });

const baseUrl = process.env.DATABASE_URL;
if (!baseUrl) {
  throw new Error('DATABASE_URL missing in backend/.env');
}

const authPrisma = new AuthPrisma({ datasources: { db: { url: withPostgresSchema(baseUrl, 'auth_schema') } } });
const companyPrisma = new CompanyPrisma({ datasources: { db: { url: withPostgresSchema(baseUrl, 'company_schema') } } });
const jobPrisma = new JobPrisma({ datasources: { db: { url: withPostgresSchema(baseUrl, 'job_schema') } } });

async function main() {
  const adminEmail = 'admin@hiresense.ai';
  const adminPassword = 'Admin@123456';
  const recruiterEmail = 'recruiter@hiresense.ai';
  const recruiterPassword = 'Recruiter@123456';
  const candidateEmail = 'candidate@hiresense.ai';
  const candidatePassword = 'Candidate@123456';

  const adminHash = await bcrypt.hash(adminPassword, 12);
  const recruiterHash = await bcrypt.hash(recruiterPassword, 12);
  const candidateHash = await bcrypt.hash(candidatePassword, 12);

  let adminUser = await authPrisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash: adminHash, role: 'COMPANY_ADMIN', isActive: true, isEmailVerified: true },
    create: {
      email: adminEmail,
      passwordHash: adminHash,
      firstName: 'Alex',
      lastName: 'Morgan',
      role: 'COMPANY_ADMIN',
      isActive: true,
      isEmailVerified: true,
    },
  });

  let company = await companyPrisma.company.findFirst({ where: { ownerUserId: adminUser.id } });
  if (!company) {
    company = await companyPrisma.company.create({
      data: {
        name: 'HireSense Demo Corp',
        slug: `hiresense-demo-${crypto.randomBytes(3).toString('hex')}`,
        industry: 'Enterprise AI & SaaS',
        size: '51-200',
        website: 'https://hiresense.ai',
        description: 'Demo enterprise workspace for HireSense AI talent intelligence.',
        ownerUserId: adminUser.id,
      },
    });
  }

  adminUser = await authPrisma.user.update({
    where: { id: adminUser.id },
    data: { companyId: company.id },
  });

  const recruiterUser = await authPrisma.user.upsert({
    where: { email: recruiterEmail },
    update: { passwordHash: recruiterHash, companyId: company.id, role: 'RECRUITER', isActive: true, isEmailVerified: true },
    create: {
      email: recruiterEmail,
      passwordHash: recruiterHash,
      firstName: 'Sarah',
      lastName: 'Chen',
      role: 'RECRUITER',
      companyId: company.id,
      isActive: true,
      isEmailVerified: true,
    },
  });

  await authPrisma.user.upsert({
    where: { email: candidateEmail },
    update: { passwordHash: candidateHash, companyId: null, role: 'CANDIDATE', isActive: true, isEmailVerified: true },
    create: {
      email: candidateEmail,
      passwordHash: candidateHash,
      firstName: 'Jordan',
      lastName: 'Patel',
      role: 'CANDIDATE',
      companyId: null,
      isActive: true,
      isEmailVerified: true,
    },
  });

  await companyPrisma.companyMember.upsert({
    where: { companyId_userId: { companyId: company.id, userId: adminUser.id } },
    update: { role: 'COMPANY_ADMIN', status: 'ACTIVE' },
    create: { companyId: company.id, userId: adminUser.id, role: 'COMPANY_ADMIN', status: 'ACTIVE' },
  });

  await companyPrisma.companyMember.upsert({
    where: { companyId_userId: { companyId: company.id, userId: recruiterUser.id } },
    update: { role: 'RECRUITER', status: 'ACTIVE' },
    create: { companyId: company.id, userId: recruiterUser.id, role: 'RECRUITER', status: 'ACTIVE' },
  });

  await companyPrisma.companySettings.upsert({
    where: { companyId: company.id },
    update: {},
    create: { companyId: company.id },
  });

  const existingJobs = await jobPrisma.job.count({ where: { companyId: company.id } });
  if (existingJobs === 0) {
    const sampleJobs = [
      {
        title: 'Senior Full Stack Engineer',
        department: 'Engineering',
        description:
          'Lead the architecture and delivery of scalable SaaS web applications using React, Node.js, Express, and PostgreSQL. Collaborate with AI engineers to integrate semantic search and real-time analytics.',
        employmentType: 'FULL_TIME',
        workMode: 'HYBRID',
        location: 'San Francisco, CA / Remote',
        minExperienceYears: 4,
        status: 'PUBLISHED',
        publishedAt: new Date(),
        skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'Docker'],
      },
      {
        title: 'Backend Microservices Architect',
        department: 'Platform',
        description:
          'Design resilient event-driven microservices with Node.js, Redis, BullMQ, and Prisma ORM on Neon Serverless PostgreSQL. Ensure strict multi-tenant security and high availability.',
        employmentType: 'FULL_TIME',
        workMode: 'REMOTE',
        location: 'Remote',
        minExperienceYears: 5,
        status: 'PUBLISHED',
        publishedAt: new Date(),
        skills: ['Node.js', 'PostgreSQL', 'Redis', 'BullMQ', 'Microservices'],
      },
      {
        title: 'Applied AI Engineer (RAG & LLMs)',
        department: 'AI Research',
        description:
          'Build production RAG pipelines, pgvector semantic matching systems, and structured LLM evaluation workflows using modern inference APIs.',
        employmentType: 'FULL_TIME',
        workMode: 'HYBRID',
        location: 'New York, NY',
        minExperienceYears: 3,
        status: 'PUBLISHED',
        publishedAt: new Date(),
        skills: ['LLMs', 'RAG', 'pgvector', 'Node.js', 'Python'],
      },
    ];

    for (const j of sampleJobs) {
      await jobPrisma.job.create({
        data: {
          companyId: company.id,
          createdByUserId: adminUser.id,
          title: j.title,
          department: j.department,
          description: j.description,
          employmentType: j.employmentType,
          workMode: j.workMode,
          location: j.location,
          minExperienceYears: j.minExperienceYears,
          status: j.status,
          publishedAt: j.publishedAt,
          skills: {
            create: j.skills.map((skillName) => ({
              skillName,
              normalizedName: skillName.toLowerCase(),
              isRequired: true,
              weight: 1,
            })),
          },
        },
      });
    }
  }

  console.log('SEED_COMPLETE');
  console.log(`Company: ${company.name} (${company.id})`);
  console.log(`Admin Login: ${adminEmail} / ${adminPassword}`);
  console.log(`Recruiter Login: ${recruiterEmail} / ${recruiterPassword}`);
  console.log(`Candidate Login: ${candidateEmail} / ${candidatePassword}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await Promise.all([authPrisma.$disconnect(), companyPrisma.$disconnect(), jobPrisma.$disconnect()]);
  });
