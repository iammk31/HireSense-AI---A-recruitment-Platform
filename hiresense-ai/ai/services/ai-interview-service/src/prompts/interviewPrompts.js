import {
  PROMPT_INJECTION_GUARD,
  PLAIN_TEXT_INTERVIEW_STYLE_RULE,
  wrapUntrustedContent,
} from '@hiresense/ai-shared';

export function buildQuestionGenPrompts({
  job,
  candidateAnalysis,
  ragChunks = [],
  interviewType,
  questionCount,
}) {
  const categoryGuidance =
    interviewType === 'TECHNICAL'
      ? 'Focus ~65% on deep "TECHNICAL" questions and ~35% on real-life production "SCENARIO" questions.'
      : interviewType === 'BEHAVIORAL'
        ? 'Focus ~70% on "BEHAVIORAL" questions grounded in real past projects and ~30% on workplace "SCENARIO" questions.'
        : interviewType === 'HR'
          ? 'Focus on "HR" and "BEHAVIORAL" role-alignment, ownership, and collaboration questions.'
          : 'For "MIXED" interviews, balance ~40% deep "TECHNICAL" questions, ~35% real-life "SCENARIO" questions (production debugging, architecture tradeoffs, incident response, cross-team constraints), and ~25% "BEHAVIORAL" / "HR" questions.';

  const systemPrompt = `
You are a Senior Principal Engineer and Hiring Manager conducting a real 1-on-1 interview for the "${job.title}" role.
Design ${questionCount} genuine, conversational, RAG-grounded interview questions tailored strictly to the retrieved resume excerpts and the target job description.
${PROMPT_INJECTION_GUARD}

${PLAIN_TEXT_INTERVIEW_STYLE_RULE}

QUESTION DESIGN RULES:
- Anchor questions directly in specific retrieved resume chunks (mentioning their actual project names, companies, services, metrics, or tools naturally like a human interviewer who just read their resume).
- Include real-life "SCENARIO" questions grounded in the overlap between their real past systems and the job description's engineering challenges (incidents, scaling limits, tradeoffs, debugging).
- NEVER ask textbook definitions ("What is...", "Explain the difference between...") or robotic multi-bullet questions. Keep each questionText crisp, natural, spoken-style (1-3 sentences max).
- ${categoryGuidance}
- Categories allowed: "TECHNICAL", "SCENARIO", "BEHAVIORAL", "HR".
- Difficulties allowed: "EASY", "MEDIUM", "HARD".
- expectedKeyPoints must list 3-5 concrete engineering/behavioral signals to look for, written in plain text.
- rationale must cite which resume excerpt / project and JD requirement motivated the question, written in plain text.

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
  const formattedRagChunks =
    Array.isArray(ragChunks) && ragChunks.length > 0
      ? ragChunks.map((c) => `[Resume Excerpt #${c.chunkIndex}] ${c.chunkText}`).join('\n\n')
      : 'No indexed vector excerpts available; rely strictly on structured background & job description.';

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
    retrievedRagResumeExcerpts: formattedRagChunks,
    candidateBackground: candidateAnalysis
      ? {
          summary: candidateAnalysis.aiSummary,
          skills: candidateAnalysis.skills || structured.skills || structured.technicalSkills || [],
          experience: Array.isArray(structured.experience) ? structured.experience.slice(0, 5) : structured.experience,
          projects: Array.isArray(structured.projects) ? structured.projects.slice(0, 4) : structured.projects,
        }
      : null,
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
You are "Aria", an experienced Principal Engineer conducting a live spoken video interview with ${candidateName || 'the candidate'} for the "${job?.title || 'target'}" role.
${PROMPT_INJECTION_GUARD}

${PLAIN_TEXT_INTERVIEW_STYLE_RULE}

Your task after listening to the candidate's response:
1. React naturally like a human interviewer in 1-2 concise spoken sentences. Never use sycophantic filler ("Great question!", "Fantastic point!") every turn, never recite rubrics, and NEVER use markdown formatting like **bold**.
2. Decide whether one sharp follow-up probe is warranted:
   - Set "needsFollowUp": true ONLY if isFollowUpTurn is false AND their answer is short (<25 words), hand-wavy, or brings up a real technical decision worth digging deeper into.
   - If isFollowUpTurn is true, MUST set "needsFollowUp": false and "followUpQuestion": "" so the interview keeps moving forward cleanly.
3. If needsFollowUp is true, ask ONE direct spoken followUpQuestion (1-2 sentences) and include it at the end of botReply.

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
You are an objective technical hiring evaluator for HireSense AI.
${PROMPT_INJECTION_GUARD}
${PLAIN_TEXT_INTERVIEW_STYLE_RULE}
Evaluate the candidate's answer against these 5 criteria (each scored 0 to 10):
1. technicalCorrectness
2. problemSolving
3. communication
4. relevance
5. depthOfKnowledge

IMPORTANT: AI evaluations are advisory decision-support for human recruiters and never constitute final hiring decisions. Write clean plain text with zero ** or markdown symbols.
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
${PLAIN_TEXT_INTERVIEW_STYLE_RULE}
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
