// Offline smoke checks: no network, required features present, vendor intact.
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert';

const html = readFileSync(new URL('../game/index.html', import.meta.url), 'utf8');
assert(!/https?:\/\//.test(html), 'no network URLs');
assert(!/\beval\s*\(|new Function|fetch\s*\(|XMLHttpRequest|WebSocket/.test(html), 'no eval/network APIs');
for (const needle of ['SAPU ES', 'Hammer', 'PAPAN SKOR', 'MENYAPU', 'GARIS HOG',
  'scoreEnd', 'aiThrow', 'sweeping', 'scene', 'curl']) {
  assert(html.includes(needle), 'missing: ' + needle);
}
const vendor = readFileSync(new URL('../vendor/makefun-game.ts', import.meta.url));
assert.equal(createHash('sha256').update(vendor).digest('hex'),
  'dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129', 'vendor byte-for-byte');
const main = readFileSync(new URL('../main.ts', import.meta.url), 'utf8');
assert(main.includes('buildDossier') && main.includes('MAKEFUN_OUTPUT_DIR'));
console.log('smoke ok; index.html bytes =', statSync(new URL('../game/index.html', import.meta.url)).size);
