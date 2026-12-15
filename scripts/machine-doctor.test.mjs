import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { inspectWorkspace, diagnose } from './machine-doctor.mjs';
const temp = fn => { const dir = mkdtempSync(join(tmpdir(), 'machine-doctor-')); try { fn(dir); } finally { rmSync(dir, { recursive: true, force: true }); } };
test('non-repository is reported without mutation', () => temp(dir => { assert.equal(inspectWorkspace(dir).git, false); }));
test('real git workspace detects branch and untracked changes', () => temp(dir => {
  execFileSync('git', ['init', '-q', '-b', 'main', dir]);
  assert.equal(inspectWorkspace(dir).branch, 'main');
  assert.equal(inspectWorkspace(dir).dirty, false);
  writeFileSync(join(dir, 'new.txt'), 'hello');
  assert.equal(inspectWorkspace(dir).dirty, true);
}));
test('rejects missing directory', () => temp(dir => { assert.throws(() => inspectWorkspace(join(dir, 'missing'))); }));
test('actual tool diagnostics never claim authentication', () => temp(dir => {
  const r = diagnose(dir); assert.equal(r.checks.node.installed, true); assert.equal(r.checks.git.installed, true); assert.equal(r.authentication, 'not_checked');
  assert.equal(r.ready, r.missing.length === 0 && r.availableAgents.length > 0);
}));
