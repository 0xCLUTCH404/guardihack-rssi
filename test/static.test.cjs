const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const source = fs.readFileSync(path.join(root, 'app.js'), 'utf8');

test('HTML loads local assets and declares essential accessible containers', () => {
  for (const asset of ['style.css', 'app.js']) {
    assert.ok(html.includes('="' + asset + '"'));
    assert.ok(fs.statSync(path.join(root, asset)).size > 0);
  }
  for (const id of ['app', 'modal', 'modalContent', 'toast']) {
    assert.ok(html.includes('id="' + id + '"'));
  }
  assert.match(html, /<html lang="fr"/);
  assert.match(html, /role="status"/);
});

test('three distinct missions retain the documented timers and four decisions', () => {
  // Evaluate the project's static data only, before browser DOM initialization.
  const boundary = source.indexOf("const KEY=");
  assert.ok(boundary > 0, 'Expected mission data before the browser entry point');
  const missions = vm.runInNewContext(source.slice(0, boundary) + '\nmissions', {}, {timeout: 1000});
  assert.equal(missions.length, 3);
  assert.equal(new Set(missions.map(m => m.id)).size, 3);
  assert.equal(Array.from(missions, m => m.time).join(','), '90,60,40');
  for (const mission of missions) {
    assert.equal(mission.steps.length, 4);
    for (const step of mission.steps) {
      assert.ok(step.title && step.body);
    }
  }
});

test('malformed progress starts fresh without marking working storage unavailable', () => {
  const boundary = source.indexOf("let filter=");
  assert.ok(boundary > 0);
  const restore = getItem => vm.runInNewContext(
    source.slice(0, boundary) + "\n({storageOK, active: saved.active})",
    { document: { querySelector: () => ({}) }, localStorage: { getItem } },
    { timeout: 1000 },
  );
  const malformed = restore(() => "{broken");
  assert.equal(malformed.storageOK, true);
  assert.equal(malformed.active, null);
  const unavailable = restore(() => { throw new Error("storage blocked"); });
  assert.equal(unavailable.storageOK, false);
  assert.equal(unavailable.active, null);
});
