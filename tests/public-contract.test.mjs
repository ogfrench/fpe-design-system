import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);

const publicFiles = [
  'index.html',
  'offline.html',
  'app.js',
  'styles.css',
  'implementations/ai-first-design-guide/index.html',
  'implementations/ai-first-design-guide/view.html',
  'implementations/ai-first-design-guide/guide.css',
  'implementations/ai-first-design-guide/guide.js',
  'css/fpe-theme.css',
  'css/fpe-motion.css',
  'r/registry.json',
  'r/fpe-theme.json',
  'r/fpe-logo.json',
  'r/fpe-hero.json',
  'assets/brand/fpe-mark.svg',
  'assets/brand/fpe-mark-gradient.svg',
  'assets/brand/fpe-mark-white.svg',
  'assets/brand/fpe-mark-black.svg',
];

test('the static distribution preserves public reference, download and registry URLs', () => {
  for (const path of publicFiles) {
    const file = new URL(path, dist);
    const stat = statSync(file);
    assert.ok(stat.isFile() && stat.size > 0, path + ' must be a non-empty file');
    if (path.endsWith('.json')) {
      assert.doesNotThrow(() => JSON.parse(readFileSync(file, 'utf8')), path);
    }
  }
});

test('every pinned material asset remains available at its original URL', () => {
  const manifest = JSON.parse(readFileSync(new URL('../assets/materials/manifest.json', import.meta.url), 'utf8'));
  for (const { path } of manifest.assets) {
    const original = readFileSync(new URL('../' + path, import.meta.url));
    assert.deepEqual(readFileSync(new URL(path, dist)), original, path);
  }
});
