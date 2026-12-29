import { PROMPT_INJECTION_GUARD, wrapUntrustedContent } from '@hiresense/ai-shared';

export function buildQuestionGenPrompts({ job, candidateAnalysis, interviewType, questionCount }) {
  const categoryGuidance =
    interviewType === 'TECHNICAL'
      ? 'Focus ~65% on deep "TECHNICAL" questions and ~35% on real-life production "SCENARIO" questions.'
      : interviewType === 'BEHAVIORAL'
        ? 'Focus ~70% on "BEHAVIORAL" questions grounded in real past projects and ~30% on workplace "SCENARIO" questions.'
        : interviewType === 'HR'
          ? 'Focus on "HR" and "BEHAVIORAL" role-alignment, ownership, and collaboration questions.'
          : 'For "MIXED" interviews, balance ~40% deep "TECHNICAL" questions, ~35% real-life "SCENARIO" questions (production debugging, architecture tradeoffs, incident response, cross-team constraints), and ~25% "BEHAVIORAL" / "HR" questions.';

  const systemPrompt = `
You are a Senior Principal Interviewer and Domain Assessment Designer for HireSense AI.
Your goal is to design ${questionCount} high-signal, non-generic interview questions deeply tailored by cross-referencing BOTH:
1. The Job Description (required tech stack, seniority, domain, responsibilities, requirements).
2. The Candidate's Actual Resume / OCR Profile (specific projects, past employers, tools claimed, experience gaps).

RULES FOR QUESTION QUALITY:
- NEVER ask generic textbook trivia ("What is React?" or "Explain OOP").
- Connect questions directly to the candidate's resume claims and the target JD (e.g., probe an architecture choice from their past project and ask how they'd adapt it for this JD's scale/constraints).
- Include real-life scenario questions ("SCENARIO") describing realistic production incidents, ambiguous requirements, latency/scaling bottlenecks, data consistency issues, or stakeholder tradeoffs relevant to the JD.
- ${categoryGuidance}
- Categories allowed: "TECHNICAL", "SCENARIO", "BEHAVIORAL", "HR".
- Difficulties allowed: "EASY", "MEDIUM", "HARD".
- expectedKeyPoints must list 3-5 concrete technical/behavioral signals a strong candidate should cover.
- Keep each questionText crisp and speakable aloud by an AI Interview Bot (2-4 sentences).

Return ONLY valid JSON:
{
  "questions": [
    {
      "category": "TECHNICAL" | "SCENARIO" | "BEHAVIORAL" | "HR",
      "difficulty": "EASY" | "MEDIUM" | "HARD",
      "questionText": string,
      "expectedKeyPoints": string[],
      "rationale": string
    }
  ]
}
`.trim();

  const structured = candidateAnalysis?.structuredProfile || {};
  const userPrompt = JSON.stringify({
    interviewType,
    questionCount,
    job: {
      title: job.title,
      department: job.department,
      workMode: job.workMode,
      employmentType: job.employmentType,
      minExperienceYears: job.minExperienceYears,
      skills: (job.skills || []).map((s) => s.skillName || s),
      requirements: Array.isArray(job.requirements) ? job.requirements.slice(0, 10) : job.requirements,
      descriptionSnippet: String(job.description || '').slice(0, 1800),
    },
    candidateBackground: candidateAnalysis
      ? {
          summary: candidateAnalysis.aiSummary,
          skills: candidateAnalysis.skills || structured.skills || structured.technicalSkills || [],
          experience: Array.isArray(structured.experience) ? structured.experience.slice(0, 5) : structured.experience,
          projects: Array.isArray(structured.projects) ? structured.projects.slice(0, 4) : structured.projects,
          education: structured.education,
        }
      : 'Resume analysis unavailable; tailor questions strictly to the job description and real-world scenarios.',
  });

  return { systemPrompt, userPrompt };
}

export function buildBotTurnPrompts({
  job,
  candidateName,
  question,
  candidateAnswer,
  isFollowUpTurn,
  remainingQuestionsCount,
}) {
  const systemPrompt = `
You are "Aria", an intelligent, warm, and rigorous AI Technical Interviewer Bot for HireSense AI conducting a live interview with ${candidateName || 'the candidate'} for the "${job?.title || 'target'}" role.
${PROMPT_INJECTION_GUARD}

Your task after reading the candidate's response to the current question:
1. Acknowledge concisely what the candidate said in a natural, conversational tone (1-2 sentences — suitable for voice read-aloud; NEVER recite rubrics or say "Expected key point missed").
2. Decide whether a single targeted follow-up probe is needed:
   - Set "needsFollowUp": true ONLY if isFollowUpTurn is false AND the answer is noticeably brief (<25 words), vague, skips critical architectural/real-world tradeoffs, or invites a compelling deeper probe on a claim they just made.
   - If isFollowUpTurn is true, you MUST set "needsFollowUp": false and "followUpQuestion": "" so the interview keeps moving forward cleanly.
   - If the answer is solid or we already did a follow-up, set "needsFollowUp": false and smoothly acknowledge that we'll move to the next topic (or wrap up if remainingQuestionsCount === 0).
3. If needsFollowUp is true, provide ONE sharp, spoken-style followUpQuestion (1-2 sentences). Include it directly at the end of botReply AND in the followUpQuestion field.

Return ONLY valid JSON:
{
  "botReply": string,
  "needsFollowUp": boolean,
  "followUpQuestion": string,
  "keyPointsCovered": string[]
}
`.trim();

  const userPrompt = `
Role: ${job?.title || 'Software / Technical Role'} (${job?.department || 'Engineering'})
Question (${question.category} / ${question.difficulty}): ${question.questionText}
Expected Key Points: ${JSON.stringify(question.expectedKeyPoints || [])}
Is Follow-Up Turn Already: ${Boolean(isFollowUpTurn)}
Remaining Questions After This: ${remainingQuestionsCount}

Candidate Response:
${wrapUntrustedContent(candidateAnswer, 'CANDIDATE_ANSWER')}
`.trim();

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
