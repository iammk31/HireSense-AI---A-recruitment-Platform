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

export async function getAdminSummary(companyId, correlationId) {
  const [membersRes, jobRes, candRes, aiRes, intRes] = await Promise.allSettled([
    fetchInternalStats(env.COMPANY_SERVICE_URL, '/api/v1/companies/internal/members', companyId, correlationId),
    fetchInternalStats(env.JOB_SERVICE_URL, '/api/v1/jobs/internal/stats', companyId, correlationId),
    fetchInternalStats(env.CANDIDATE_SERVICE_URL, '/api/v1/candidates/internal/stats', companyId, correlationId),
    fetchInternalStats(env.AI_RESUME_SERVICE_URL, '/api/v1/ai/resumes/internal/stats', companyId, correlationId),
    fetchInternalStats(env.AI_INTERVIEW_SERVICE_URL, '/api/v1/ai/interviews/internal/stats', companyId, correlationId),
  ]);

  const members = membersRes.status === 'fulfilled' && Array.isArray(membersRes.value) ? membersRes.value : [];
  const jobs =
    jobRes.status === 'fulfilled'
      ? jobRes.value
      : { totalJobs: 0, publishedJobs: 0, draftJobs: 0, closedJobs: 0, recentJobs: [], byCreator: [] };
  const candidates =
    candRes.status === 'fulfilled'
      ? candRes.value
      : {
          totalCandidates: 0,
          totalApplications: 0,
          shortlistedCount: 0,
          resumesProcessed: 0,
          resumesPending: 0,
          resumesFailed: 0,
          pipelineBreakdown: [],
          recentCandidates: [],
          recentActivities: [],
        };
  const aiResume =
    aiRes.status === 'fulfilled' ? aiRes.value : { totalProcessed: 0, failedJobs: 0, avgProcessingTimeMs: 0 };
  const interviews =
    intRes.status === 'fulfilled'
      ? intRes.value
      : {
          totalInterviews: 0,
          scheduledCount: 0,
          evaluatedCount: 0,
          averageScore: 0,
          totalAssessments: 0,
          assignedAssessments: 0,
          evaluatedAssessments: 0,
          avgAssessmentScore: 0,
          totalVideoRooms: 0,
          liveVideoRooms: 0,
          endedVideoRooms: 0,
          totalRecordings: 0,
          interviewsByCreator: [],
          assessmentsByCreator: [],
          videoRoomsByCreator: [],
        };

  const jobCreatorMap = new Map((jobs.byCreator || []).map((r) => [r.userId, r]));
  const intCreatorMap = new Map((interviews.interviewsByCreator || []).map((r) => [r.userId, r.count]));
  const assessCreatorMap = new Map((interviews.assessmentsByCreator || []).map((r) => [r.userId, r.count]));
  const videoCreatorMap = new Map((interviews.videoRoomsByCreator || []).map((r) => [r.userId, r.count]));

  const hrTeam = members.map((m) => {
    const jStats = jobCreatorMap.get(m.userId) || { jobsCreated: 0, publishedJobs: 0, totalApplicants: 0 };
    return {
      memberId: m.id,
      userId: m.userId,
      fullName: m.user ? `${m.user.firstName} ${m.user.lastName}` : 'Unknown User',
      email: m.user?.email || '—',
      role: m.role,
      status: m.status,
      isActive: m.user?.isActive ?? true,
      lastLoginAt: m.user?.lastLoginAt || null,
      joinedAt: m.joinedAt,
      jobsCreated: jStats.jobsCreated || 0,
      publishedJobs: jStats.publishedJobs || 0,
      totalApplicantsOnJobs: jStats.totalApplicants || 0,
      aiInterviewsCreated: intCreatorMap.get(m.userId) || 0,
      assessmentsAssigned: assessCreatorMap.get(m.userId) || 0,
      videoRoomsCreated: videoCreatorMap.get(m.userId) || 0,
    };
  });

  const userNameMap = new Map(hrTeam.map((h) => [h.userId, h.fullName]));

  const recruitersCount = hrTeam.filter((m) => m.role === 'RECRUITER').length;
  const interviewersCount = hrTeam.filter((m) => m.role === 'INTERVIEWER').length;
  const adminsCount = hrTeam.filter((m) => m.role === 'COMPANY_ADMIN' || m.role === 'SUPER_ADMIN').length;

  return {
    hrSummary: {
      totalMembers: hrTeam.length,
      totalHrs: recruitersCount + interviewersCount,
      recruitersCount,
      interviewersCount,
      adminsCount,
    },
    hrTeam,
    jobMetrics: {
      totalJobs: jobs.totalJobs || 0,
      publishedJobs: jobs.publishedJobs || 0,
      draftJobs: jobs.draftJobs || 0,
      closedJobs: jobs.closedJobs || 0,
      recentJobs: (jobs.recentJobs || []).map((j) => ({
        ...j,
        createdByName: userNameMap.get(j.createdByUserId) || 'HR Member',
      })),
    },
    candidateMetrics: {
      totalCandidates: candidates.totalCandidates || 0,
      totalApplications: candidates.totalApplications || 0,
      shortlistedCount: candidates.shortlistedCount || 0,
      resumesProcessed: candidates.resumesProcessed || 0,
      resumesPending: candidates.resumesPending || 0,
      resumesFailed: candidates.resumesFailed || 0,
      pipelineBreakdown: candidates.pipelineBreakdown || [],
      recentCandidates: candidates.recentCandidates || [],
      recentActivities: candidates.recentActivities || [],
    },
    interviewMetrics: {
      totalInterviews: interviews.totalInterviews || 0,
      scheduledCount: interviews.scheduledCount || 0,
      evaluatedCount: interviews.evaluatedCount || 0,
      averageScore: interviews.averageScore || 0,
      totalAssessments: interviews.totalAssessments || 0,
      assignedAssessments: interviews.assignedAssessments || 0,
      evaluatedAssessments: interviews.evaluatedAssessments || 0,
      avgAssessmentScore: interviews.avgAssessmentScore || 0,
      totalVideoRooms: interviews.totalVideoRooms || 0,
      liveVideoRooms: interviews.liveVideoRooms || 0,
      endedVideoRooms: interviews.endedVideoRooms || 0,
      totalRecordings: interviews.totalRecordings || 0,
    },
    aiResumeMetrics: aiResume,
  };
}
