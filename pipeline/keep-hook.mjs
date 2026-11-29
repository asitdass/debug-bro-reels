// The hook is the owner's choice: the automated frame check may not rewrite it. Puts the first scene, the caption and
// the hook list of episode.json back to the committed version; other edits stay.
// usage: node pipeline/keep-hook.mjs <slug>      (run before committing the frame check's edits)
// Node built-ins only.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
if (!slug) throw new Error('give an episode slug');
const rel = `episodes/${slug}/episode.json`;
const file = path.join(ROOT, rel);

const before = execFileSync('git', ['show', `HEAD:${rel}`], {cwd: ROOT, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024});
const old = JSON.parse(before);
let now;
try {
  now = JSON.parse(fs.readFileSync(file, 'utf8'));
} catch {
  fs.writeFileSync(file, before);
  console.log(`${rel} was no longer readable: restored the committed version`);
  process.exit(0);
}

const differs = (a, b) => JSON.stringify(a) !== JSON.stringify(b);
const restored = [];
if (differs(now.scenes?.[0], old.scenes[0])) {
  if (!Array.isArray(now.scenes) || !now.scenes.length) now.scenes = old.scenes;
  else now.scenes[0] = old.scenes[0];
  restored.push('first scene');
}
for (const key of ['caption', 'hooks'])
  if (differs(now[key], old[key])) {
    now[key] = old[key];
    restored.push(key);
  }

if (restored.length) {
  const indent = before.match(/\n( +)"/)?.[1].length ?? 2;
  fs.writeFileSync(file, `${JSON.stringify(now, null, indent)}${before.endsWith('\n') ? '\n' : ''}`);
  console.log(`kept the hook as written (undid edits to: ${restored.join(', ')})`);
} else console.log('hook unchanged');
