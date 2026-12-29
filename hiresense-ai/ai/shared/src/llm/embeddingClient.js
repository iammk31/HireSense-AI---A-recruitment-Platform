import crypto from 'node:crypto';
import OpenAI from 'openai';

/**
 * Deterministic normalized local feature-hashing vector (1536-dim default)
 * used automatically when the configured LLM provider (e.g. Groq) does not expose /v1/embeddings.
 */
function buildLocalSemanticVector(text, dimensions = 1536) {
  const vec = new Float64Array(dimensions);
  const tokens = String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  // Add unigrams + bigrams for richer semantic matching
  const features = [...tokens];
  for (let i = 0; i < tokens.length - 1; i++) {
    features.push(`${tokens[i]}_${tokens[i + 1]}`);
  }

  for (const feat of features) {
    const hash = crypto.createHash('sha256').update(feat).digest();
    const idx = hash.readUInt32BE(0) % dimensions;
    const sign = (hash[4] & 1) === 0 ? 1 : -1;
    vec[idx] += sign;
  }

  let norm = 0;
  for (let i = 0; i < dimensions; i++) norm += vec[i] * vec[i];
  norm = Math.sqrt(norm) || 1;
  return Array.from(vec, (v) => v / norm);
}

/**
 * Creates an embedding generator using OpenAI-compatible /v1/embeddings
 * with automatic fallback to local normalized vectors for pgvector similarity search.
 */
export function createEmbeddingClient(env) {
  const apiKey = env.EMBEDDING_API_KEY || env.OPENAI_API_KEY || env.GROK_API_KEY;
  const baseURL = (env.EMBEDDING_BASE_URL || env.OPENAI_BASE_URL || env.GROK_BASE_URL || '')
    .replace(/\/chat\/completions\/?$/i, '')
    .replace(/\/+$/, '');
  const dimensions = env.EMBEDDING_DIMENSIONS || 1536;
  const forceLocal = env.EMBEDDING_PROVIDER === 'local' || baseURL.includes('api.groq.com');

  const client =
    !forceLocal && apiKey && baseURL
      ? new OpenAI({
          apiKey,
          baseURL,
          timeout: env.AI_REQUEST_TIMEOUT_MS || 60000,
          maxRetries: 1,
        })
      : null;

  return {
    async embedTexts(texts) {
      const inputs = Array.isArray(texts) ? texts : [texts];
      if (inputs.length === 0) return [];

      if (client) {
        try {
          const response = await client.embeddings.create({
            model: env.GROK_EMBEDDING_MODEL,
            input: inputs,
          });
          return response.data.map((item) => item.embedding);
        } catch {
          // Fall through to deterministic normalized vectors
        }
      }

      return inputs.map((t) => buildLocalSemanticVector(t, dimensions));
    },

    async embedSingle(text) {
      const [vector] = await this.embedTexts([text]);
      return vector;
    },
  };
}
