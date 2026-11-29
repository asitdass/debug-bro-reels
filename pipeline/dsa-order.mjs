// DSA-101 goes through data/dsa150.json in order (n = 1, 2, 3, ...), leaving out questions that already have an episode.
// usage: node pipeline/dsa-order.mjs     prints the next question to make
// Node built-ins only.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJSON = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

/** every DSA episode on disk: [{slug, n, leetcode}] */
export function dsaEpisodes(root = ROOT) {
  return fs
    .readdirSync(path.join(root, 'episodes'))
    .filter((d) => d.startsWith('dsa101-') && fs.existsSync(path.join(root, 'episodes', d, 'episode.json')))
    .map((slug) => {
      const {dsa} = readJSON(path.join(root, 'episodes', slug, 'episode.json'));
      return {slug, n: dsa?.n, leetcode: dsa?.leetcode};
    });
}

/** the question that comes after these episodes: {episode, problem}; problem is undefined when all are made */
export function nextQuestion(made, problems = readJSON(path.join(ROOT, 'data/dsa150.json')).problems) {
  const done = new Set(made.map((e) => e.leetcode));
  const problem = [...problems].sort((a, b) => a.n - b.n).find((p) => !done.has(p.leetcode));
  return {episode: made.length + 1, problem};
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const {episode, problem: p} = nextQuestion(dsaEpisodes());
  console.log(p ? `Question ${episode} (dsa.n ${episode}): ${p.name}, LeetCode ${p.leetcode}, ${p.difficulty}, ${p.category} (list position ${p.n} of 150)` : 'all 150 questions have an episode');
}
