import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateAiCompletion } from '@gladysassistant/integration-sdk';
import { API_URL, buildBody, chatCompletion, pickModel } from '../src/deepinfra.js';
import { normalizeConfig } from '../src/config.js';

const config = normalizeConfig({ api_key: 'secret-key' });
const completion = { choices: [{ message: { role: 'assistant', content: 'Hello' } }] };

function fakeFetch(status = 200, payload = completion) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init });
    return { ok: status < 400, status, json: async () => payload };
  };
  return { impl, calls };
}

test('the router uses the fast model, everything else the chat model', () => {
  assert.equal(pickModel('intent-classification', config), config.fast_model);
  assert.equal(pickModel('chat', config), config.model);
  assert.equal(pickModel(undefined, config), config.model);
});

test('Gladys hints are stripped and the model injected', () => {
  const body = buildBody(
    { messages: [], purpose: 'chat', categories: ['light'], max_tokens: 50 },
    config,
  );
  assert.equal(body.purpose, undefined);
  assert.equal(body.categories, undefined);
  assert.equal(body.model, config.model);
  assert.equal(body.max_tokens, 50);
  assert.equal(body.temperature, config.temperature);
});

test('the completion is sent to DeepInfra with the bearer key and returned', async () => {
  const { impl, calls } = fakeFetch();
  const result = await chatCompletion(
    { messages: [{ role: 'user', content: 'hi' }] },
    config,
    impl,
  );
  assert.equal(calls[0].url, API_URL);
  assert.equal(calls[0].init.headers.Authorization, 'Bearer secret-key');
  assert.deepEqual(validateAiCompletion(result), []);
});

test('a missing key or an HTTP error throws without leaking the key', async () => {
  await assert.rejects(
    chatCompletion({ messages: [] }, normalizeConfig(), fakeFetch().impl),
    /API key/,
  );
  await assert.rejects(
    chatCompletion({ messages: [] }, config, fakeFetch(401).impl),
    (err) => /401/.test(err.message) && !err.message.includes('secret-key'),
  );
});
