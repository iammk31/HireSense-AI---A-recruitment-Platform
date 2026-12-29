import { PROMPT_INJECTION_GUARD, wrapUntrustedContent } from '@hiresense/ai-shared';

export function buildAssessmentGenPrompts({
  job,
  candidateAnalysis,
  mcqCount,
  codingCount,
  difficulty,
  allowedLanguages,
}) {
  const systemPrompt = `
You are an enterprise technical assessment architect for HireSense AI.
Generate a balanced online technical assessment tailored strictly to the Job Description (and candidate background if provided).
You MUST generate:
- Exactly ${mcqCount} MCQ questions (questionType: "MCQ")
- Exactly ${codingCount} Coding challenges (questionType: "CODING")

Rules for MCQ questions:
- Each MCQ must have exactly 4 distinct options in "options" (array of 4 strings) and "correctOptionIndex" (0, 1, 2, or 3).
- Include a concise "explanation" and "topic".
- Set "points" to 10 (or 5-15 based on difficulty).

Rules for CODING questions:
- Write clear problem statements reading input from Standard Input (stdin) and printing output to Standard Output (stdout), so any compiler (Python, JS, TS, C, C++, Java, Go, Rust, PHP, Ruby, Bash) can solve them identically.
- Include "constraints" (time/input limits).
- Include 4 "testCases": 2 sample test cases ("isHidden": false) and 2 hidden evaluation test cases ("isHidden": true), each with exact "input" and "expectedOutput" strings.
- Do NOT include starterCode (the platform automatically attaches starter code templates for all compilers).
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
