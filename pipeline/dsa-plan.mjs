// What should this scheduled DSA-101 run do? Prints GitHub step outputs:
//   action=write    make the next question
//   action=deliver  slug=<slug>   a question was written but never delivered: send that one
//   action=skip     today (IST) already got its reel (backup cron, or a late run)
// Node built-ins only: the planning job runs this without installing packages.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJSON = (p, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return fallback;
  }
};

const istDay = (t) => new Date(new Date(t).getTime() + 5.5 * 3600_000).toISOString().slice(0, 10);
const published = readJSON(path.join(ROOT, 'data/published.json'), []);
const sent = new Set(published.map((p) => p.slug));
// one reel a day
const recent = published.some((p) => p.slug.startsWith('dsa101-') && istDay(p.postedAt) === istDay(Date.now()));
const pending = fs
  .readdirSync(path.join(ROOT, 'episodes'))
  .filter((d) => d.startsWith('dsa101-') && fs.existsSync(path.join(ROOT, 'episodes', d, 'episode.json')) && !sent.has(d))
  .sort();

// a run started by hand ("Run workflow") ignores the slot guard
if (recent && process.env.MANUAL !== 'true') console.log('action=skip');
else if (pending.length) console.log(`action=deliver\nslug=${pending[0]}`);
else console.log('action=write');
