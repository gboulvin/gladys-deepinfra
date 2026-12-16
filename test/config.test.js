import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('defaults apply when nothing is configured', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
});

test('user values win, trimmed, and numbers are coerced and clamped', () => {
  const config = normalizeConfig({ api_key: ' k ', model: 'm', temperature: '5' });
  assert.equal(config.api_key, 'k');
  assert.equal(config.model, 'm');
  assert.equal(config.temperature, 2);
});

test('blank text falls back to the defaults', () => {
  assert.equal(normalizeConfig({ model: '  ' }).model, DEFAULT_CONFIG.model);
  assert.equal(normalizeConfig({ temperature: 'x' }).temperature, DEFAULT_CONFIG.temperature);
});
