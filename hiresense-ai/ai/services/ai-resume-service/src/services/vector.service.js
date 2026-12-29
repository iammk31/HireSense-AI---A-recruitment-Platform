import crypto from 'node:crypto';
import { prisma } from '../config/prisma.js';

function formatVectorLiteral(vector) {
  return `[${vector.map((n) => Number(n).toFixed(8)).join(',')}]`;
}

export async function saveResumeEmbeddings({ companyId, resumeId, candidateId, chunks, vectors }) {
  await prisma.resumeEmbedding.deleteMany({ where: { resumeId } });

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const vec = vectors[i];
    const id = crypto.randomUUID();
    if (vec && Array.isArray(vec) && vec.length > 0) {
      const vecLiteral = formatVectorLiteral(vec);
      await prisma.$executeRawUnsafe(
        `INSERT INTO "ai_resume_schema"."resume_embeddings"
          ("id", "company_id", "resume_id", "candidate_id", "chunk_index", "section_type", "chunk_text", "embedding", "created_at")
         VALUES ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5, 'FULL', $6, $7::public.vector, NOW())`,
        id,
        companyId,
        resumeId,
        candidateId,
        chunk.chunkIndex,
        chunk.text,
        vecLiteral
      );
    } else {
      await prisma.resumeEmbedding.create({
        data: {
          id,
          companyId,
          resumeId,
          candidateId,
          chunkIndex: chunk.chunkIndex,
          sectionType: 'FULL',
          chunkText: chunk.text,
        },
      });
    }
  }
}

export async function saveJobEmbedding({ companyId, jobId, contentText, vector }) {
  const id = crypto.randomUUID();
  if (vector && Array.isArray(vector) && vector.length > 0) {
    const vecLiteral = formatVectorLiteral(vector);
    await prisma.$executeRawUnsafe(
      `INSERT INTO "ai_resume_schema"."job_embeddings"
        ("id", "company_id", "job_id", "content_text", "embedding", "created_at", "updated_at")
       VALUES ($1::uuid, $2::uuid, $3::uuid, $4, $5::public.vector, NOW(), NOW())
       ON CONFLICT ("job_id")
       DO UPDATE SET "content_text" = EXCLUDED."content_text", "embedding" = EXCLUDED."embedding", "updated_at" = NOW()`,
      id,
      companyId,
      jobId,
      contentText,
      vecLiteral
    );
  } else {
    await prisma.jobEmbedding.upsert({
      where: { jobId },
      update: { contentText },
      create: { id, companyId, jobId, contentText },
    });
  }
}

export async function computeResumeJobCosineSimilarity(companyId, resumeId, jobId) {
  try {
    const rows = await prisma.$queryRawUnsafe(
      `SELECT MAX(1 - (re.embedding OPERATOR(public.<=>) je.embedding)) AS similarity
       FROM "ai_resume_schema"."resume_embeddings" re
       JOIN "ai_resume_schema"."job_embeddings" je ON je.job_id = $3::uuid
       WHERE re.company_id = $1::uuid
         AND re.resume_id = $2::uuid
         AND re.embedding IS NOT NULL
         AND je.embedding IS NOT NULL`,
      companyId,
      resumeId,
      jobId
    );
    const val = Number(rows?.[0]?.similarity);
    return Number.isFinite(val) ? Math.max(0, Math.min(1, val)) : null;
  } catch {
    return null;
  }
}

export async function retrieveRelevantResumeChunks({ companyId, candidateId, queryVector, topK = 5 }) {
  if (queryVector && Array.isArray(queryVector) && queryVector.length > 0) {
    try {
      const vecLiteral = formatVectorLiteral(queryVector);
      const rows = await prisma.$queryRawUnsafe(
        `SELECT id, chunk_index AS "chunkIndex", chunk_text AS "chunkText",
                1 - (embedding OPERATOR(public.<=>) $3::public.vector) AS similarity
         FROM "ai_resume_schema"."resume_embeddings"
         WHERE company_id = $1::uuid AND candidate_id = $2::uuid AND embedding IS NOT NULL
         ORDER BY embedding OPERATOR(public.<=>) $3::public.vector ASC
         LIMIT $4`,
        companyId,
        candidateId,
        vecLiteral,
        topK
      );
      if (rows.length > 0) return rows;
    } catch {
      // Fall back to ordered chunk retrieval if pgvector query fails
    }
  }

  return prisma.resumeEmbedding.findMany({
    where: { companyId, candidateId },
    orderBy: { chunkIndex: 'asc' },
    take: topK,
    select: { id: true, chunkIndex: true, chunkText: true },
  });
}
