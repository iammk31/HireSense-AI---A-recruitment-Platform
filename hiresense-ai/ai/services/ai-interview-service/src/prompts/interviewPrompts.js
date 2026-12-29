import { PROMPT_INJECTION_GUARD, wrapUntrustedContent } from '@hiresense/ai-shared';

export function buildQuestionGenPrompts({ job, candidateAnalysis, interviewType, questionCount }) {
  const systemPrompt = `
You are an enterprise technical & behavioral interview designer for HireSense AI.
Generate ${questionCount} structured interview questions tailored specifically to the job description and the candidate's actual experience/projects.
Categories allowed: "TECHNICAL", "BEHAVIORAL", "HR".
Difficulties allowed: "EASY", "MEDIUM", "HARD".
Return ONLY valid JSON:
{
  "questions": [
    {
      "category": "TECHNICAL" | "BEHAVIORAL" | "HR",
      "difficulty": "EASY" | "MEDIUM" | "HARD",
      "questionText": string,
      "expectedKeyPoints": string[],
      "rationale": string
    }
  ]
}
`.trim();

  const userPrompt = JSON.stringify({
    interviewType,
    questionCount,
    job: {
      title: job.title,
      department: job.department,
      minExperienceYears: job.minExperienceYears,
      skills: (job.skills || []).map((s) => s.skillName),
      descriptionSnippet: String(job.description || '').slice(0, 1500),
    },
    candidateBackground: candidateAnalysis
      ? {
          summary: candidateAnalysis.aiSummary,
          profile: candidateAnalysis.structuredProfile,
        }
      : 'Resume analysis unavailable; tailor questions strictly to the job description.',
  });

  return { systemPrompt, userPrompt };
}

export function buildAnswerEvalPrompts({ question, answerText, job }) {
  const systemPrompt = `
You are an objective interview evaluation assistant for HireSense AI.
${PROMPT_INJECTION_GUARD}
Evaluate the candidate's answer against these 5 rubric criteria (each scored 0 to 10):
1. technicalCorrectness
2. problemSolving
3. communication
4. relevance
5. depthOfKnowledge

IMPORTANT: AI evaluations are advisory decision-support for human recruiters and never constitute final hiring decisions.
Return ONLY valid JSON:
{
  "technicalCorrectness": number,
  "problemSolving": number,
  "communication": number,
  "relevance": number,
  "depthOfKnowledge": number,
  "overallScore": number,
  "explanation": string,
  "strengths": string[],
  "weaknesses": string[],
  "suggestedImprovements": string[]
}
`.trim();

  const userPrompt = `
Role Context: ${job?.title || 'Target Role'}
Question (${question.category} - ${question.difficulty}): ${question.questionText}
Expected Key Points: ${JSON.stringify(question.expectedKeyPoints)}

Candidate Answer:
${wrapUntrustedContent(answerText, 'CANDIDATE_ANSWER')}
`.trim();

  return { systemPrompt, userPrompt };
}

export function buildReportSynthesisPrompts({ interview, evaluations }) {
  const systemPrompt = `
You are synthesizing an interview evaluation report for human recruiters.
Provide a balanced executive summary, top strengths, areas of concern, and an advisory-only recommendation note reminding the recruiter that final hiring decisions rest with the hiring team.
Return ONLY valid JSON:
{
  "executiveSummary": string,
  "strengthsSummary": string[],
  "areasOfConcern": string[],
  "recommendationNote": string
}
`.trim();

  const userPrompt = JSON.stringify({
    interviewTitle: interview.title,
    interviewType: interview.interviewType,
    evaluations: evaluations.map((e) => ({
      overallScore: e.overallScore,
      explanation: e.explanation,
      strengths: e.strengths,
      weaknesses: e.weaknesses,
    })),
  });

  return { systemPrompt, userPrompt };
}
