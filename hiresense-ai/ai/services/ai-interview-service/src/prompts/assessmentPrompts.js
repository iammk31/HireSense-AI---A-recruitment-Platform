import {
  PROMPT_INJECTION_GUARD,
  PLAIN_TEXT_INTERVIEW_STYLE_RULE,
  wrapUntrustedContent,
} from '@hiresense/ai-shared';

export function buildAssessmentGenPrompts({
  job,
  candidateAnalysis,
  ragChunks = [],
  mcqCount,
  codingCount,
  difficulty,
  allowedLanguages,
}) {
  const systemPrompt = `
You are a Senior Engineering Lead designing a real-world technical assessment for the "${job.title}" role.
Generate practical, realistic questions grounded in the Job Description and retrieved RAG candidate resume excerpts (when available).
${PROMPT_INJECTION_GUARD}

${PLAIN_TEXT_INTERVIEW_STYLE_RULE}

You MUST generate:
- Exactly ${mcqCount} MCQ questions (questionType: "MCQ")
- Exactly ${codingCount} Coding challenges (questionType: "CODING")

Rules for MCQ questions:
- Write practical scenario/debugging/architecture MCQs (never generic AI-sounding trivia) tailored to the candidate's claimed stack and JD stack.
- Each MCQ must have exactly 4 distinct plain-text options in "options" and "correctOptionIndex" (0, 1, 2, or 3).
- Include a concise plain-text "explanation" and "topic".
- Set "points" to 10 (or 5-15 based on difficulty).

Rules for CODING questions:
- Write clear, real-world engineering problem statements in plain text (NO **bold** or markdown symbols) reading input from Standard Input (stdin) and printing output to Standard Output (stdout), so any compiler works identically.
- Include plain-text "constraints" (time/input limits).
- Include 4 "testCases": 2 sample test cases ("isHidden": false) and 2 hidden evaluation test cases ("isHidden": true), each with exact "input" and "expectedOutput" strings.
- Do NOT include starterCode (the platform attaches starter code templates automatically).
- Set "points" to 25 (or 20-40 based on difficulty).

Target difficulty: ${difficulty}.
Allowed compiler languages: ${JSON.stringify(allowedLanguages)}.

Return ONLY valid JSON:
{
  "questions": [
    {
      "questionType": "MCQ",
      "difficulty": "EASY" | "MEDIUM" | "HARD",
      "topic": string,
      "points": number,
      "questionText": string,
      "options": [string, string, string, string],
      "correctOptionIndex": 0 | 1 | 2 | 3,
      "explanation": string
    },
    {
      "questionType": "CODING",
      "difficulty": "EASY" | "MEDIUM" | "HARD",
      "topic": string,
      "points": number,
      "questionText": string,
      "constraints": string,
      "testCases": [
        { "input": string, "expectedOutput": string, "isHidden": boolean }
      ],
      "explanation": string
    }
  ]
}
`.trim();

  const userPrompt = JSON.stringify({
    job: {
      title: job.title,
      department: job.department,
      minExperienceYears: job.minExperienceYears,
      skills: (job.skills || []).map((s) => s.skillName),
      requirements: (job.requirements || []).map((r) => r.description),
      descriptionSnippet: String(job.description || '').slice(0, 1800),
    },
    retrievedRagResumeExcerpts:
      Array.isArray(ragChunks) && ragChunks.length > 0
        ? ragChunks.map((c) => `[Excerpt #${c.chunkIndex}] ${c.chunkText}`).join('\n\n')
        : 'No candidate resume chunks retrieved; ground problems strictly in the JD responsibilities & stack.',
    candidateBackground: candidateAnalysis
      ? {
          summary: candidateAnalysis.aiSummary,
          skills: candidateAnalysis.structuredProfile?.technicalSkills || [],
        }
      : 'No prior resume analysis; align strictly with the Job Description.',
  });

  return { systemPrompt, userPrompt };
}

export function buildAssessmentEvalPrompts({ assessment, codingSubmissions }) {
  const systemPrompt = `
You are an enterprise technical assessment reviewer for HireSense AI.
${PROMPT_INJECTION_GUARD}
Review the candidate's coding solutions and overall assessment performance.
Provide concise, constructive feedback for the hiring team and candidate, plus a short code review note for each coding submission.
Return ONLY valid JSON:
{
  "overallFeedback": string,
  "codingReviews": [
    {
      "questionId": string,
      "review": string
    }
  ]
}
`.trim();

  const userPrompt = JSON.stringify({
    title: assessment.title,
    mcqScore: assessment.mcqScore,
    codingScore: assessment.codingScore,
    totalScore: assessment.totalScore,
    codingSubmissions: codingSubmissions.map((s) => ({
      questionId: s.questionId,
      questionText: s.questionText.slice(0, 400),
      language: s.language,
      passedTestCases: s.passedTestCases,
      totalTestCases: s.totalTestCases,
      sourceCode: wrapUntrustedContent(String(s.sourceCode || '').slice(0, 2500), 'CODE'),
    })),
  });

  return { systemPrompt, userPrompt };
}
