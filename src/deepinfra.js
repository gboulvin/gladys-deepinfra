// -----------------------------------------------------------------------------
// DeepInfra client: its API is OpenAI-compatible, so a plain fetch is enough
// (no extra dependency). The API key is never logged.
// -----------------------------------------------------------------------------

import { AI_CHAT_PURPOSES } from '@gladysassistant/integration-sdk';

export const API_URL = 'https://api.deepinfra.com/v1/openai/chat/completions';
// Gladys awaits the ack under 120 s (20 s for the intent router): stay under.
const TIMEOUT_MS = 110_000;
const FAST_TIMEOUT_MS = 18_000;

/**
 * Pick the model: the cheap one for the intent router, the strong one else.
 */
export function pickModel(purpose, config) {
  return purpose === AI_CHAT_PURPOSES.INTENT_CLASSIFICATION ? config.fast_model : config.model;
}

/**
 * Build the request body from the Gladys request (`purpose`/`categories` are
 * Gladys hints, unknown to DeepInfra).
 */
export function buildBody(request, config) {
  const { purpose, categories, ...body } = request; // eslint-disable-line no-unused-vars
  return { temperature: config.temperature, ...body, model: pickModel(purpose, config) };
}

/**
 * Ask DeepInfra for a chat completion.
 * @param {object} request OpenAI-compatible request relayed by Gladys
 * @param {object} config normalized config
 * @param {typeof fetch} [fetchImpl] injected in tests (no network)
 */
export async function chatCompletion(request, config, fetchImpl = fetch) {
  if (!config.api_key) {
    throw new Error('No DeepInfra API key configured.');
  }
  const fast = request.purpose === AI_CHAT_PURPOSES.INTENT_CLASSIFICATION;
  const response = await fetchImpl(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.api_key}` },
    body: JSON.stringify(buildBody(request, config)),
    signal: AbortSignal.timeout(fast ? FAST_TIMEOUT_MS : TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`DeepInfra answered HTTP ${response.status}`);
  }
  return response.json();
}
