// Was this episode already delivered? Prints "yes" or "no" (data/published.json).
// usage: node pipeline/delivered.mjs <slug>
// Node built-ins only.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../data/published.json');
const slug = process.argv[2];
if (!slug) throw new Error('give an episode slug');
// an unreadable log must stop the run: guessing "no" could send a reel twice
console.log(JSON.parse(fs.readFileSync(file, 'utf8')).some((p) => p.slug === slug) ? 'yes' : 'no');
