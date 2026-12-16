// Defaults mirror the `default` values of the manifest `config_schema`.
export const DEFAULT_CONFIG = {
  api_key: '',
  model: 'meta-llama/Llama-3.3-70B-Instruct-Turbo',
  fast_model: 'meta-llama/Meta-Llama-3.1-8B-Instruct',
  temperature: 0.3,
};

/**
 * Merge the user config with the defaults and force the types (a form can
 * send strings or empty values).
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const text = (value, fallback) =>
    typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback;
  const temperature = Number(raw.temperature ?? DEFAULT_CONFIG.temperature);
  return {
    api_key: text(raw.api_key, DEFAULT_CONFIG.api_key),
    model: text(raw.model, DEFAULT_CONFIG.model),
    fast_model: text(raw.fast_model, DEFAULT_CONFIG.fast_model),
    temperature: Number.isFinite(temperature)
      ? Math.min(2, Math.max(0, temperature))
      : DEFAULT_CONFIG.temperature,
  };
}
