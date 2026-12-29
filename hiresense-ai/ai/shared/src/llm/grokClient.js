import OpenAI from 'openai';

/**
 * Creates an OpenAI-compatible client pointed at the configured OPENAI_URL / GROK_BASE_URL.
 */
export function createGrokClient({ apiKey, baseURL, timeout = 60000 }) {
  const cleanBase = String(baseURL || 'https://api.groq.com/openai/v1')
    .replace(/\/chat\/completions\/?$/i, '')
    .replace(/\/+$/, '');

  return new OpenAI({
    apiKey,
    baseURL: cleanBase,
    timeout,
    maxRetries: 2,
  });
}

/**
 * Executes a structured JSON completion and validates output via Zod.
 * Falls back cleanly from strict json_object mode if a model/provider rejects response_format.
 */
export async function generateStructuredJson({
  client,
  model,
  systemPrompt,
  userPrompt,
  schema,
  temperature = 0.1,
}) {
  let completion;
  try {
    completion = await client.chat.completions.create({
      model,
      temperature,
      max_tokens: 4096,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    });
  } catch (err) {
    // Fallback if model does not support response_format: json_object
    if (err?.status === 400) {
      completion = await client.chat.completions.create({
        model,
        temperature,
        max_tokens: 4096,
        messages: [
          {
            role: 'system',
            content: `${systemPrompt}\n\nIMPORTANT: Respond with ONLY raw valid JSON (no markdown fences).`,
          },
          { role: 'user', content: userPrompt },
        ],
      });
    } else {
      throw err;
    }
  }

  const rawContent = completion.choices?.[0]?.message?.content;
  if (!rawContent) {
    throw new Error('Empty response received from AI provider');
  }

  let parsedJson;
  try {
    parsedJson = JSON.parse(rawContent);
  } catch {
    const match = rawContent.match(/\{[\s\S]*\}/);
    if (!match) {
      throw new Error('AI provider did not return valid JSON');
    }
    parsedJson = JSON.parse(match[0]);
  }

  return {
    data: schema.parse(parsedJson),
    usage: completion.usage || null,
    model: completion.model || model,
  };
}
