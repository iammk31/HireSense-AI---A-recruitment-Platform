import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import {
  ApiError,
  DOMAIN_EVENTS,
  createRedisClient,
  publishDomainEvent,
} from '@hiresense/backend-shared';
import {
  createGrokClient,
  generateStructuredJson,
  createEmbeddingClient,
  extractDocumentWithMetadata,
  chunkText,
  stripMarkdownSymbols,
} from '@hiresense/ai-shared';
import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';
import {
  parsedResumeSchema,
  matchExplanationSchema,
  ragAnswerSchema,
  jdDraftSchema,
} from '../validators/resumeAi.validator.js';
import {
  buildResumeParsePrompts,
  buildMatchExplanationPrompts,
  buildRagQuestionPrompts,
  buildJdGenerationPrompts,
} from '../prompts/resumePrompts.js';
import {
  saveResumeEmbeddings,
  saveJobEmbedding,
  computeResumeJobCosineSimilarity,
  retrieveRelevantResumeChunks,
} from './vector.service.js';

const grokClient = createGrokClient({
  apiKey: env.GROK_API_KEY,
  baseURL: env.GROK_BASE_URL,
  timeout: env.AI_REQUEST_TIMEOUT_MS,
});
const embeddingClient = createEmbeddingClient(env);

let redisPub;
function getRedisPub() {
  if (!redisPub && env.NODE_ENV !== 'test') {
    redisPub = createRedisClient(env.REDIS_URL, { lazyConnect: true });
  }
  return redisPub;
}

async function loadResumeBuffer({ storageProvider, storageKey, fileUrl, resumeId, isPortalProfile, portalUserId, correlationId }) {
  if (storageProvider === 'LOCAL') {
    try {
      return await fs.readFile(fileUrl);
    } catch {
      // Fallback: fetch file bytes from candidate-service over internal HTTP
      const endpoint = isPortalProfile && portalUserId
        ? `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/portal-resumes/${portalUserId}/file`
        : `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/resumes/${resumeId}/file`;
      const res = await fetch(endpoint, {
        headers: {
          'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
          'x-correlation-id': correlationId || '',
        },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`Failed to fetch resume from candidate-service: ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    }
  }
  if (storageProvider === 'S3') {
    const s3 = new S3Client({
      region: env.AWS_REGION || 'us-east-1',
      credentials:
        env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY
          ? { accessKeyId: env.AWS_ACCESS_KEY_ID, secretAccessKey: env.AWS_SECRET_ACCESS_KEY }
          : undefined,
    });
    const out = await s3.send(new GetObjectCommand({ Bucket: env.AWS_S3_BUCKET, Key: storageKey }));
    const chunks = [];
    for await (const chunk of out.Body) chunks.push(chunk);
    return Buffer.concat(chunks);
  }
  if (storageProvider === 'CLOUDINARY') {
    const res = await fetch(fileUrl);
    if (!res.ok) throw new Error(`Failed to fetch resume from Cloudinary: ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
  throw new Error(`Unsupported storageProvider: ${storageProvider}`);
}

async function fetchJobDetails(companyId, jobId, correlationId) {
  const res = await fetch(`${env.JOB_SERVICE_URL}/api/v1/jobs/internal/${jobId}`, {
    headers: {
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      'x-company-id': companyId,
      'x-correlation-id': correlationId || '',
    },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new ApiError(404, 'Target job not found for matching', 'JOB_NOT_FOUND');
  const json = await res.json();
  return json.data;
}

async function tryEmbedTexts(texts, logger) {
  try {
    return await embeddingClient.embedTexts(texts);
  } catch (err) {
    logger?.warn({ err: err.message }, 'Embedding API unavailable; falling back to lexical + Grok scoring');
    return texts.map(() => null);
  }
}

function computeSkillAndExperienceMatch(job, profile) {
  const jobSkills = (job.skills || []).map((s) => ({
    name: s.skillName,
    norm: s.normalizedName || s.skillName.toLowerCase().trim(),
    isRequired: s.isRequired !== false,
    weight: Number(s.weight || 1),
  }));

  const candidateSkillSet = new Set(
    [...(profile.technicalSkills || []), ...(profile.softSkills || [])].map((s) => s.toLowerCase().trim())
  );

  // Also check projects & experience text for skill mentions
  const resumeSearchText = JSON.stringify({
    exp: profile.experience || [],
    proj: profile.projects || [],
    summary: profile.summary || '',
  }).toLowerCase();

  const matchedSkills = [];
  const missingSkills = [];
  let earnedWeight = 0;
  let totalWeight = 0;

  for (const js of jobSkills) {
    totalWeight += js.weight;
    const isDirect = candidateSkillSet.has(js.norm);
    const isFuzzy = [...candidateSkillSet].some((cs) => cs.includes(js.norm) || js.norm.includes(cs));
    const inText = resumeSearchText.includes(js.norm);
    if (isDirect || isFuzzy || inText) {
      matchedSkills.push(js.name);
      earnedWeight += js.weight;
    } else {
      missingSkills.push(js.name);
    }
  }

  const skillMatchScore = totalWeight > 0 ? (earnedWeight / totalWeight) * 100 : 75;

  const requiredExp = Number(job.minExperienceYears || 0);
  const candidateExp = Number(profile.totalExperienceYears ?? 0);
  let experienceMatchScore = 100;
  if (requiredExp > 0) {
    experienceMatchScore = Math.min(100, Math.round((candidateExp / requiredExp) * 100));
  }

  return { matchedSkills, missingSkills, skillMatchScore, experienceMatchScore };
}

export async function processJobEmbedding(jobData, logger) {
  const skillsText = (jobData.skills || []).map((s) => s.skillName).join(', ');
  const reqText = (jobData.requirements || []).map((r) => r.description).join('; ');
  const contentText = `${jobData.title}\nDepartment: ${jobData.department}\nSkills: ${skillsText}\nRequirements: ${reqText}\n${jobData.description}`;

  const [vector] = await tryEmbedTexts([contentText], logger);
  await saveJobEmbedding({
    companyId: jobData.companyId,
    jobId: jobData.jobId,
    contentText,
    vector,
  });
}

export async function processResumeJob(jobData, bullJobId, logger) {
  const startTime = Date.now();
  const { companyId, jobId, candidateId, resumeId, idempotencyKey, uploadedByUserId, correlationId } = jobData;

  const existingDone = await prisma.aiProcessingJob.findUnique({ where: { idempotencyKey } });
  if (existingDone?.status === 'COMPLETED') {
    return { skipped: true, reason: 'Already processed idempotently' };
  }

  await prisma.aiProcessingJob.upsert({
    where: { idempotencyKey },
    update: { status: 'EXTRACTING', bullJobId, attempts: { increment: 1 }, errorMessage: null },
    create: {
      companyId,
      resumeId,
      jobId,
      bullJobId,
      idempotencyKey,
      status: 'EXTRACTING',
      attempts: 1,
    },
  });

  try {
    const buffer = await loadResumeBuffer(jobData);
    const { text: rawText, extractionMethod } = await extractDocumentWithMetadata(buffer, jobData.mimeType);
    if (!rawText || rawText.length < 15) {
      throw new Error('Could not extract meaningful text from resume document');
    }

    const rawTextHash = crypto.createHash('sha256').update(rawText).digest('hex');

    // Step 1: Parse structured resume via Grok
    const { systemPrompt, userPrompt } = buildResumeParsePrompts(rawText);
    const parsedResult = await generateStructuredJson({
      client: grokClient,
      model: env.GROK_CHAT_MODEL,
      systemPrompt,
      userPrompt,
      schema: parsedResumeSchema,
    });
    const profile = parsedResult.data;

    // Save ResumeAnalysis + ExtractedSkills
    const analysis = await prisma.resumeAnalysis.upsert({
      where: { resumeId },
      update: {
        rawTextHash,
        rawText,
        extractionMethod,
        structuredProfile: profile,
        aiSummary: profile.summary,
        modelUsed: parsedResult.model,
      },
      create: {
        companyId,
        resumeId,
        candidateId,
        rawTextHash,
        rawText,
        extractionMethod,
        structuredProfile: profile,
        aiSummary: profile.summary,
        modelUsed: parsedResult.model,
      },
    });

    await prisma.extractedSkill.deleteMany({ where: { analysisId: analysis.id } });
    const skillRows = [
      ...profile.technicalSkills.map((s) => ({
        companyId,
        analysisId: analysis.id,
        skillName: s,
        normalizedName: s.toLowerCase().trim(),
        category: 'TECHNICAL',
      })),
      ...profile.softSkills.map((s) => ({
        companyId,
        analysisId: analysis.id,
        skillName: s,
        normalizedName: s.toLowerCase().trim(),
        category: 'SOFT',
      })),
    ];
    if (skillRows.length > 0) {
      await prisma.extractedSkill.createMany({ data: skillRows });
    }

    // Step 2: Chunk & store embeddings in pgvector
    await prisma.aiProcessingJob.update({
      where: { idempotencyKey },
      data: { status: 'EMBEDDING' },
    });

    const chunks = chunkText(rawText);
    const vectors = await tryEmbedTexts(chunks.map((c) => c.text), logger);
    await saveResumeEmbeddings({ companyId, resumeId, candidateId, chunks, vectors });

    // Step 3: Match against target Job Description
    await prisma.aiProcessingJob.update({
      where: { idempotencyKey },
      data: { status: 'MATCHING' },
    });

    let overallScore = 0;
    if (jobId) {
      const job = await fetchJobDetails(companyId, jobId, correlationId);
      const jobEmbeddingExists = await prisma.jobEmbedding.findUnique({ where: { jobId } });
      if (!jobEmbeddingExists) {
        await processJobEmbedding({ ...job, jobId }, logger);
      }

      const semanticRaw = await computeResumeJobCosineSimilarity(companyId, resumeId, jobId);
      const semanticSimilarity = semanticRaw !== null ? semanticRaw : 0.72;
      const { matchedSkills, missingSkills, skillMatchScore, experienceMatchScore } =
        computeSkillAndExperienceMatch(job, profile);

      overallScore = Math.round(
        skillMatchScore * 0.5 + experienceMatchScore * 0.25 + semanticSimilarity * 100 * 0.25
      );
      overallScore = Math.max(0, Math.min(100, overallScore));

      const matchPrompt = buildMatchExplanationPrompts({
        job,
        profile,
        matchedSkills,
        missingSkills,
        overallScore,
      });
      const explanationRes = await generateStructuredJson({
        client: grokClient,
        model: env.GROK_CHAT_MODEL,
        ...matchPrompt,
        schema: matchExplanationSchema,
      });

      await prisma.jobMatchResult.upsert({
        where: { jobId_candidateId: { jobId, candidateId } },
        update: {
          resumeId,
          overallScore,
          semanticSimilarity,
          skillMatchScore,
          experienceMatchScore,
          matchedSkills,
          missingSkills,
          explanation: explanationRes.data.explanation,
          evidenceSnippets: explanationRes.data.evidenceSnippets,
        },
        create: {
          companyId,
          jobId,
          candidateId,
          resumeId,
          overallScore,
          semanticSimilarity,
          skillMatchScore,
          experienceMatchScore,
          matchedSkills,
          missingSkills,
          explanation: explanationRes.data.explanation,
          evidenceSnippets: explanationRes.data.evidenceSnippets,
        },
      });
    }

    // Step 4: Sync parsed contact fields & score back to candidate-service
    if (jobData.isPortalProfile && jobData.portalUserId) {
      await fetch(
        `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/portal-profiles/${jobData.portalUserId}/parsed`,
        {
          method: 'PATCH',
          headers: {
            'content-type': 'application/json',
            'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
            'x-correlation-id': correlationId || '',
          },
          body: JSON.stringify({
            parsingStatus: 'COMPLETED',
            extractionMethod,
            rawText,
            profile,
          }),
        }
      ).catch(() => {});
    } else {
      await fetch(`${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/resumes/${resumeId}/parsed`, {
        method: 'PATCH',
        headers: {
          'content-type': 'application/json',
          'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
          'x-correlation-id': correlationId || '',
        },
        body: JSON.stringify({
          parsingStatus: 'COMPLETED',
          jobId,
          aiMatchScore: overallScore,
          profile,
        }),
      }).catch(() => {});

      if (jobData.portalUserId) {
        await fetch(
          `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/portal-profiles/${jobData.portalUserId}/parsed`,
          {
            method: 'PATCH',
            headers: {
              'content-type': 'application/json',
              'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
              'x-correlation-id': correlationId || '',
            },
            body: JSON.stringify({
              parsingStatus: 'COMPLETED',
              extractionMethod,
              rawText,
              profile,
            }),
          }
        ).catch(() => {});
      }
    }

    const processingTimeMs = Date.now() - startTime;
    await prisma.aiProcessingJob.update({
      where: { idempotencyKey },
      data: { status: 'COMPLETED', processingTimeMs },
    });

    const pub = getRedisPub();
    if (pub) {
      await publishDomainEvent(
        pub,
        DOMAIN_EVENTS.RESUME_PROCESSED,
        {
          companyId,
          jobId,
          candidateId,
          resumeId,
          candidateName: profile.fullName,
          overallScore,
          uploadedByUserId,
        },
        correlationId
      ).catch(() => {});
    }

    return { completed: true, overallScore, processingTimeMs };
  } catch (err) {
    await prisma.aiProcessingJob.update({
      where: { idempotencyKey },
      data: { status: 'FAILED', errorMessage: err.message },
    });
    if (jobData.isPortalProfile && jobData.portalUserId) {
      await fetch(
        `${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/portal-profiles/${jobData.portalUserId}/parsed`,
        {
          method: 'PATCH',
          headers: {
            'content-type': 'application/json',
            'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
            'x-correlation-id': correlationId || '',
          },
          body: JSON.stringify({ parsingStatus: 'FAILED' }),
        }
      ).catch(() => {});
    } else {
      await fetch(`${env.CANDIDATE_SERVICE_URL}/api/v1/candidates/internal/resumes/${resumeId}/parsed`, {
        method: 'PATCH',
        headers: {
          'content-type': 'application/json',
          'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
          'x-correlation-id': correlationId || '',
        },
        body: JSON.stringify({ parsingStatus: 'FAILED' }),
      }).catch(() => {});
    }
    throw err;
  }
}

export async function getJobProcessingStatus(companyId, jobId) {
  const jobs = await prisma.aiProcessingJob.findMany({
    where: { companyId, jobId },
    orderBy: { createdAt: 'desc' },
  });

  const summary = { total: jobs.length, queued: 0, processing: 0, completed: 0, failed: 0 };
  for (const j of jobs) {
    if (j.status === 'QUEUED') summary.queued++;
    else if (j.status === 'COMPLETED') summary.completed++;
    else if (j.status === 'FAILED') summary.failed++;
    else summary.processing++;
  }
  return { summary, jobs };
}

export async function getJobMatches(companyId, jobId) {
  const matches = await prisma.jobMatchResult.findMany({
    where: { companyId, jobId },
    orderBy: { overallScore: 'desc' },
  });

  const candidateIds = matches.map((m) => m.candidateId);
  const analyses = await prisma.resumeAnalysis.findMany({
    where: { companyId, candidateId: { in: candidateIds } },
  });
  const analysisByCandidate = new Map(analyses.map((a) => [a.candidateId, a]));

  return matches.map((m) => ({
    ...m,
    analysis: analysisByCandidate.get(m.candidateId) || null,
  }));
}

export async function rematchJob(companyId, jobId, correlationId) {
  const job = await fetchJobDetails(companyId, jobId, correlationId);
  await processJobEmbedding({ ...job, jobId });

  const existingMatches = await prisma.jobMatchResult.findMany({ where: { companyId, jobId } });
  const results = [];

  for (const match of existingMatches) {
    const analysis = await prisma.resumeAnalysis.findUnique({ where: { resumeId: match.resumeId } });
    if (!analysis) continue;
    const profile = analysis.structuredProfile;
    const semanticRaw = await computeResumeJobCosineSimilarity(companyId, match.resumeId, jobId);
    const semanticSimilarity = semanticRaw !== null ? semanticRaw : match.semanticSimilarity;
    const { matchedSkills, missingSkills, skillMatchScore, experienceMatchScore } =
      computeSkillAndExperienceMatch(job, profile);
    const overallScore = Math.max(
      0,
      Math.min(100, Math.round(skillMatchScore * 0.5 + experienceMatchScore * 0.25 + semanticSimilarity * 100 * 0.25))
    );

    const updated = await prisma.jobMatchResult.update({
      where: { id: match.id },
      data: { overallScore, semanticSimilarity, skillMatchScore, experienceMatchScore, matchedSkills, missingSkills },
    });
    results.push(updated);
  }
  return results;
}

export async function getCandidateAnalysis(companyId, candidateId) {
  const analysis = await prisma.resumeAnalysis.findFirst({
    where: { companyId, candidateId },
    include: { skills: true },
    orderBy: { createdAt: 'desc' },
  });
  if (!analysis) throw new ApiError(404, 'AI resume analysis not found for candidate', 'ANALYSIS_NOT_FOUND');
  return analysis;
}

export async function askCandidateRag(companyId, candidateId, question) {
  const analysis = await getCandidateAnalysis(companyId, candidateId);
  const [queryVector] = await tryEmbedTexts([question]);
  const chunks = await retrieveRelevantResumeChunks({
    companyId,
    candidateId,
    queryVector,
    topK: 5,
  });

  const prompts = buildRagQuestionPrompts({
    question,
    chunks,
    structuredProfile: analysis.structuredProfile,
  });

  const result = await generateStructuredJson({
    client: grokClient,
    model: env.GROK_CHAT_MODEL,
    ...prompts,
    schema: ragAnswerSchema,
  });

  const citedText = chunks
    .filter((c) => result.data.citedChunks.includes(c.chunkIndex))
    .map((c) => ({ chunkIndex: c.chunkIndex, excerpt: stripMarkdownSymbols(c.chunkText.slice(0, 260)) }));

  return {
    question,
    answer: stripMarkdownSymbols(result.data.answer),
    groundedInResume: result.data.groundedInResume,
    citations: citedText,
    modelUsed: result.model,
  };
}

export async function getCandidateRagContext(companyId, candidateId, { query, topK = 6 }) {
  const analysis = await prisma.resumeAnalysis.findFirst({
    where: { companyId, candidateId },
    include: { skills: true },
    orderBy: { createdAt: 'desc' },
  });

  const [queryVector] = await tryEmbedTexts([query]);
  let retrievedChunks = await retrieveRelevantResumeChunks({
    companyId,
    candidateId,
    queryVector,
    topK,
  });

  // Fallback: synthesize grounded excerpts from structured profile if vector table is empty
  if ((!retrievedChunks || retrievedChunks.length === 0) && analysis?.structuredProfile) {
    const p = analysis.structuredProfile;
    const synth = [];
    if (analysis.aiSummary) synth.push(`Summary: ${analysis.aiSummary}`);
    if (Array.isArray(p.experience)) {
      p.experience.slice(0, 4).forEach((e) => {
        synth.push(`Experience at ${e.company} as ${e.role} (${e.duration || ''}): ${(e.highlights || []).join('; ')}`);
      });
    }
    if (Array.isArray(p.projects)) {
      p.projects.slice(0, 4).forEach((pr) => {
        synth.push(`Project ${pr.name}: ${pr.description} (Tech: ${(pr.technologies || []).join(', ')})`);
      });
    }
    if (Array.isArray(p.technicalSkills) && p.technicalSkills.length > 0) {
      synth.push(`Skills: ${p.technicalSkills.join(', ')}`);
    }
    retrievedChunks = synth.map((chunkText, idx) => ({ chunkIndex: idx + 1, chunkText }));
  }

  return {
    analysis,
    retrievedChunks: (retrievedChunks || []).map((c) => ({
      chunkIndex: c.chunkIndex,
      chunkText: c.chunkText,
      similarity: c.similarity ?? null,
    })),
  };
}

export async function generateJobDescription(input) {
  const prompts = buildJdGenerationPrompts(input);
  const result = await generateStructuredJson({
    client: grokClient,
    model: env.GROK_CHAT_MODEL,
    ...prompts,
    schema: jdDraftSchema,
    temperature: 0.4,
  });
  return { ...result.data, modelUsed: result.model };
}

export async function getInternalStats(companyId) {
  const [totalProcessed, failedJobs, avgAgg] = await Promise.all([
    prisma.aiProcessingJob.count({ where: { companyId, status: 'COMPLETED' } }),
    prisma.aiProcessingJob.count({ where: { companyId, status: 'FAILED' } }),
    prisma.aiProcessingJob.aggregate({
      where: { companyId, status: 'COMPLETED' },
      _avg: { processingTimeMs: true },
    }),
  ]);
  return {
    totalProcessed,
    failedJobs,
    avgProcessingTimeMs: Math.round(avgAgg._avg.processingTimeMs || 0),
  };
}
