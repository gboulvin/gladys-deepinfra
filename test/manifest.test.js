import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DEFAULT_CONFIG } from '../src/config.js';

const manifest = JSON.parse(
  await readFile(new URL('../gladys-assistant-integration.json', import.meta.url), 'utf8'),
);
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const LANGS = ['en', 'fr', 'de', 'es'];

function multiLang(value, where) {
  for (const lang of LANGS) {
    assert.equal(typeof value?.[lang], 'string', `${where} lacks "${lang}"`);
  }
}

test('versions agree between package.json, manifest and docker image', () => {
  assert.equal(manifest.version, pkg.version);
  assert.ok(manifest.docker_image.endsWith(`:${manifest.version}`));
});

test('an AI provider declares no triggers, scene actions or widgets', () => {
  assert.equal(manifest.type, 'ai');
  for (const field of ['scene_triggers', 'scene_actions', 'widgets']) {
    assert.equal(manifest[field], undefined);
  }
  assert.deepEqual(manifest.transports, ['cloud']);
  assert.ok(manifest.categories.includes('assistants'));
});

test('descriptions are 10 to 100 characters in en, fr, de and es', () => {
  multiLang(manifest.description, 'description');
  for (const lang of LANGS) {
    const { length } = manifest.description[lang];
    assert.ok(length >= 10 && length <= 100, `${lang} description is ${length} characters`);
  }
});

test('config_schema texts are multi-language and defaults match the code', () => {
  for (const field of manifest.config_schema) {
    multiLang(field.label, `${field.key}.label`);
    if (field.description) multiLang(field.description, `${field.key}.description`);
    if ('default' in field) assert.equal(field.default, DEFAULT_CONFIG[field.key], field.key);
  }
});
