import { spawnSync } from 'node:child_process';
import { realpathSync, statSync, accessSync, constants } from 'node:fs';
import { resolve } from 'node:path';
import { platform, arch } from 'node:os';
import { pathToFileURL } from 'node:url';

const tools = ['git', 'node', 'npm', 'python3', 'gh', 'codex', 'claude', 'opencode', 'cursor-agent'];
const agents = tools.slice(5);
const cleanEnv = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => /^(PATH|HOME|USERPROFILE|SYSTEMROOT|WINDIR|PATHEXT|LANG|LC_ALL|TMPDIR|TEMP|TMP)$/i.test(k)));
function probe(command, args, cwd) {
  const r = spawnSync(command, args, { cwd, env: cleanEnv(), encoding: 'utf8', timeout: 4000, maxBuffer: 65536, windowsHide: true, shell: false });
  if (r.error || r.status !== 0) return { ok: false, reason: r.error?.code ?? `exit_${r.status}` };
  return { ok: true, output: (r.stdout || r.stderr || '').trim() };
}
export function inspectWorkspace(directory = process.cwd()) {
  const cwd = realpathSync(resolve(directory));
  if (!statSync(cwd).isDirectory()) throw new Error('Workspace must be a directory');
  accessSync(cwd, constants.R_OK);
  const root = probe('git', ['rev-parse', '--show-toplevel'], cwd);
  if (!root.ok) return { directory: cwd, git: false, branch: null, dirty: null };
  const branch = probe('git', ['branch', '--show-current'], cwd);
  const status = probe('git', ['--no-optional-locks', 'status', '--porcelain=v1', '--untracked-files=normal'], cwd);
  return { directory: cwd, git: true, root: root.output, branch: branch.ok ? branch.output || '(detached)' : null, dirty: status.ok ? Boolean(status.output) : null };
}
export function diagnose(directory = process.cwd()) {
  const workspace = inspectWorkspace(directory);
  const checks = Object.fromEntries(tools.map(name => {
    const p = name === 'node' ? { ok: true, output: process.version } : probe(name, ['--version'], workspace.directory);
    return [name, { installed: p.ok, ...(p.ok ? { version: p.output.split(/\r?\n/)[0].slice(0, 160) } : { reason: p.reason }) }];
  }));
  const missing = ['git', 'node', 'npm'].filter(name => !checks[name].installed);
  if (Number(process.versions.node.split('.')[0]) < 22) missing.push('node>=22');
  const availableAgents = agents.filter(name => checks[name].installed);
  return { platform: platform(), arch: arch(), workspace, checks, missing, availableAgents, ready: missing.length === 0 && availableAgents.length > 0, authentication: 'not_checked' };
}
export function main(args = process.argv.slice(2)) {
  if (args.length > 1 || args[0]?.startsWith('-')) throw new Error('Usage: node machine-doctor.mjs [workspace-directory]');
  const report = diagnose(args[0]);
  console.log(JSON.stringify(report, null, 2));
  return report.ready ? 0 : 2;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { process.exitCode = main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
