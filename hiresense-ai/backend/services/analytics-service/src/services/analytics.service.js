import { prisma } from '../config/prisma.js';
import { env } from '../config/env.js';

async function fetchInternalStats(baseUrl, path, companyId, correlationId) {
  const res = await fetch(`${baseUrl}${path}?companyId=${encodeURIComponent(companyId)}`, {
    headers: {
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      'x-company-id': companyId,
      'x-correlation-id': correlationId || '',
    },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`Stats fetch failed: ${res.status}`);
  const payload = await res.json();
  return payload.data;
}

export async function getOverviewAnalytics(companyId, correlationId) {
  const [jobRes, candRes, aiRes, intRes] = await Promise.allSettled([
    fetchInternalStats(env.JOB_SERVICE_URL, '/api/v1/jobs/internal/stats', companyId, correlationId),
    fetchInternalStats(env.CANDIDATE_SERVICE_URL, '/api/v1/candidates/internal/stats', companyId, correlationId),
    fetchInternalStats(env.AI_RESUME_SERVICE_URL, '/api/v1/ai/resumes/internal/stats', companyId, correlationId),
    fetchInternalStats(env.AI_INTERVIEW_SERVICE_URL, '/api/v1/ai/interviews/internal/stats', companyId, correlationId),
  ]);

  const jobs = jobRes.status === 'fulfilled' ? jobRes.value : { totalJobs: 0, publishedJobs: 0, recentJobs: [] };
  const candidates =
    candRes.status === 'fulfilled'
      ? candRes.value
      : { totalCandidates: 0, totalApplications: 0, shortlistedCount: 0, pipelineBreakdown: [], recentCandidates: [], recentActivities: [] };
  const aiResume =
    aiRes.status === 'fulfilled' ? aiRes.value : { totalProcessed: 0, failedJobs: 0, avgProcessingTimeMs: 0 };
  const interviews =
    intRes.status === 'fulfilled'
      ? intRes.value
      : { totalInterviews: 0, scheduledCount: 0, evaluatedCount: 0, averageScore: 0 };

  // Upsert today's snapshot in background (non-blocking)
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  prisma.analyticsSnapshot
    .upsert({
      where: { companyId_snapshotDate: { companyId, snapshotDate: today } },
      update: {
        totalJobs: jobs.totalJobs || 0,
        publishedJobs: jobs.publishedJobs || 0,
        totalCandidates: candidates.totalCandidates || 0,
        totalApplications: candidates.totalApplications || 0,
        shortlistedCount: candidates.shortlistedCount || 0,
        interviewsScheduled: interviews.scheduledCount || 0,
        interviewsCompleted: interviews.evaluatedCount || 0,
        aiJobsProcessed: aiResume.totalProcessed || 0,
        aiJobsFailed: aiResume.failedJobs || 0,
        funnelBreakdown: candidates.pipelineBreakdown || [],
      },
      create: {
        companyId,
        snapshotDate: today,
        totalJobs: jobs.totalJobs || 0,
        publishedJobs: jobs.publishedJobs || 0,
        totalCandidates: candidates.totalCandidates || 0,
        totalApplications: candidates.totalApplications || 0,
        shortlistedCount: candidates.shortlistedCount || 0,
        interviewsScheduled: interviews.scheduledCount || 0,
        interviewsCompleted: interviews.evaluatedCount || 0,
        aiJobsProcessed: aiResume.totalProcessed || 0,
        aiJobsFailed: aiResume.failedJobs || 0,
        funnelBreakdown: candidates.pipelineBreakdown || [],
      },
    })
    .catch(() => {});

  return {
    kpis: {
      totalJobs: jobs.totalJobs || 0,
      publishedJobs: jobs.publishedJobs || 0,
      totalCandidates: candidates.totalCandidates || 0,
      totalApplications: candidates.totalApplications || 0,
      shortlisted: candidates.shortlistedCount || 0,
      interviewsScheduled: interviews.scheduledCount || 0,
      interviewsEvaluated: interviews.evaluatedCount || 0,
    },
    recentJobs: jobs.recentJobs || [],
    recentCandidates: candidates.recentCandidates || [],
    pipelineBreakdown: candidates.pipelineBreakdown || [],
    recentActivities: candidates.recentActivities || [],
    aiStats: aiResume,
    interviewStats: interviews,
  };
}

export async function getPipelineAnalytics(companyId, correlationId) {
  const overview = await getOverviewAnalytics(companyId, correlationId);
  return overview.pipelineBreakdown;
}

export async function getJobsPerformance(companyId, correlationId) {
  const res = await fetch(`${env.JOB_SERVICE_URL}/api/v1/jobs?limit=50`, {
    headers: {
      'x-internal-secret': env.INTERNAL_SERVICE_SECRET,
      'x-company-id': companyId,
      'x-correlation-id': correlationId || '',
    },
    signal: AbortSignal.timeout(5000),
  }).catch(() => null);

  if (!res || !res.ok) return [];
  const json = await res.json();
  return (json.data || []).map((j) => ({
    jobId: j.id,
    title: j.title,
    department: j.department,
    status: j.status,
    applicantsCount: j.applicantsCount || 0,
    createdAt: j.createdAt,
  }));
}

export async function getInterviewAnalytics(companyId, correlationId) {
  return fetchInternalStats(
    env.AI_INTERVIEW_SERVICE_URL,
    '/api/v1/ai/interviews/internal/stats',
    companyId,
    correlationId
  ).catch(() => ({ totalInterviews: 0, scheduledCount: 0, evaluatedCount: 0, averageScore: 0 }));
}

export async function getAiProcessingAnalytics(companyId, correlationId) {
  return fetchInternalStats(
    env.AI_RESUME_SERVICE_URL,
    '/api/v1/ai/resumes/internal/stats',
    companyId,
    correlationId
  ).catch(() => ({ totalProcessed: 0, failedJobs: 0, avgProcessingTimeMs: 0 }));
}
