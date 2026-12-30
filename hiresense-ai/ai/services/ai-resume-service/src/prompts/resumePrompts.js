import { PROMPT_INJECTION_GUARD, wrapUntrustedContent } from '@hiresense/ai-shared';

const PLAIN_PROSE_RULE = 'FORMATTING RULE: Plain text ONLY. NEVER use **bold**, *italics*, __underline__, or # markdown symbols.';

export function buildResumeParsePrompts(rawResumeText) {
  const systemPrompt = `
You are an enterprise talent intelligence parser for HireSense AI.
${PROMPT_INJECTION_GUARD}

Extract accurate, factual structured candidate data strictly from the provided resume text.
Never invent companies, degrees, or skills not present in the resume.
Return ONLY valid JSON matching this schema:
{
  "fullName": string,
  "email": string | null,
  "phone": string | null,
  "location": string | null,
  "currentTitle": string | null,
  "totalExperienceYears": number | null,
  "summary": string,
  "technicalSkills": string[],
  "softSkills": string[],
  "education": [{ "institution": string, "degree": string, "field": string, "year": string }],
  "experience": [{ "company": string, "role": string, "duration": string, "highlights": string[] }],
  "previousCompanies": string[],
  "projects": [{ "name": string, "description": string, "technologies": string[] }],
  "certifications": string[]
}
`.trim();

  const userPrompt = `Parse the following candidate resume:\n${wrapUntrustedContent(rawResumeText, 'RESUME')}`;
  return { systemPrompt, userPrompt };
}

export function buildMatchExplanationPrompts({ job, profile, matchedSkills, missingSkills, overallScore }) {
  const systemPrompt = `
You are an explainable AI recruiting analyst.
${PROMPT_INJECTION_GUARD}
Provide a clear, unbiased, evidence-backed explanation of why the candidate scored ${overallScore}% for the role.
Remember: AI scores are advisory decision-support only. Never recommend automatic rejection.
${PLAIN_PROSE_RULE}
Return ONLY valid JSON:
{
  "explanation": "2-4 sentence transparent summary mentioning strengths, relevant projects/experience, and skill gaps",
  "evidenceSnippets": ["exact evidence point 1 from resume", "exact evidence point 2 from resume"]
}
`.trim();

  const userPrompt = JSON.stringify({
    job: {
      title: job.title,
      department: job.department,
      minExperienceYears: job.minExperienceYears,
      descriptionSnippet: String(job.description || '').slice(0, 1500),
    },
    candidateProfile: {
      currentTitle: profile.currentTitle,
      totalExperienceYears: profile.totalExperienceYears,
      summary: profile.summary,
      experience: profile.experience?.slice(0, 4),
      projects: profile.projects?.slice(0, 4),
    },
    matchedSkills,
    missingSkills,
    computedScore: overallScore,
  });

  return { systemPrompt, userPrompt };
}

export function buildRagQuestionPrompts({ question, chunks, structuredProfile }) {
  const systemPrompt = `
You are a RAG-grounded Resume Intelligence Assistant for HireSense AI.
${PROMPT_INJECTION_GUARD}
Answer the recruiter's question ONLY using the provided resume chunks and parsed resume facts.
If the resume does not contain evidence to answer the question, explicitly state that it is not mentioned in the resume.
Cite chunk numbers in "citedChunks".
${PLAIN_PROSE_RULE}
Return ONLY valid JSON:
{
  "answer": string,
  "citedChunks": number[],
  "groundedInResume": boolean
}
`.trim();

  const formattedChunks = chunks
    .map((c) => `[Chunk ${c.chunkIndex}] ${c.chunkText}`)
    .join('\n\n');

  const userPrompt = `
Recruiter Question: ${question}

Parsed Summary Context: ${JSON.stringify({
    fullName: structuredProfile?.fullName,
    skills: structuredProfile?.technicalSkills,
    experience: structuredProfile?.experience,
    projects: structuredProfile?.projects,
  })}

Retrieved Resume Chunks:
${wrapUntrustedContent(formattedChunks, 'RESUME_CHUNKS')}
`.trim();

  return { systemPrompt, userPrompt };
}

export function buildJdGenerationPrompts(input) {
  const systemPrompt = `
You are a senior technical recruiter and HR copywriter.
Generate a clean, inclusive, structured job description in Markdown and suggest key skills.
Return ONLY valid JSON:
{
  "description": string,
  "suggestedSkills": string[],
  "responsibilities": string[]
}
`.trim();

  const userPrompt = JSON.stringify(input);
  return { systemPrompt, userPrompt };
}
