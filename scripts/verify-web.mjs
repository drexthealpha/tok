// Rebuild the live web page from this repo and compare it byte for byte with
// what https://drexthealpha.github.io/tok/ serves.
//
// The page is built with three values that every visitor's browser already
// receives inside the page: the Supabase project URL, its anon (public) key
// and Pollar's publishable key. They are read here from the live page itself,
// so nothing secret is needed and nothing is stored in this repo.
//
// Run from the repo root after `pnpm install --frozen-lockfile`:
//   node scripts/verify-web.mjs
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SITE = process.env.TOK_SITE ?? 'https://drexthealpha.github.io/tok/';
const get = async (path) => {
  const r = await fetch(new URL(path, SITE));
  if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
};
const sha = (b) => createHash('sha256').update(b).digest('hex');

// Every file the live page loads: the HTML, its entry files, and the chunks
// those files import (followed until no new file appears).
const html = (await get('')).toString();
const live = new Map([['index.html', await get('')]]);
const queue = [...html.matchAll(/assets\/[A-Za-z0-9_.-]+\.(?:js|css)/g)].map((m) => m[0]);
while (queue.length) {
  const f = queue.shift();
  if (live.has(f)) continue;
  const body = await get(f);
  live.set(f, body);
  if (f.endsWith('.js')) {
    for (const m of body.toString().matchAll(/["'`(/](?:\.\/|assets\/)?([A-Za-z0-9_-]+-[A-Za-z0-9_-]{8}\.(?:js|css))["'`)]/g)) {
      const next = `assets/${m[1]}`;
      if (!live.has(next) && !queue.includes(next)) queue.push(next);
    }
  }
}

// The three public build values, as the live page carries them.
const text = [...live.values()].map((b) => b.toString()).join('\n');
const one = (re, name) => {
  const found = [...new Set([...text.matchAll(re)].map((m) => m[0]))];
  if (found.length !== 1) throw new Error(`expected one ${name} in the live page, found ${found.length}`);
  return found[0];
};
const env = {
  ...process.env,
  VITE_SUPABASE_URL: one(/https:\/\/[a-z0-9]{20}\.supabase\.co/g, 'Supabase URL'),
  VITE_SUPABASE_ANON_KEY: one(/eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g, 'Supabase anon key'),
  VITE_POLLAR_KEY: one(/\b[a-z]{3}_[a-z]{7}_[A-Za-z0-9]{32}\b/g, 'Pollar publishable key'),
};

execFileSync('pnpm', ['--filter', '@tok/web', 'build'], { env, stdio: 'ignore', shell: process.platform === 'win32' });

const dist = 'web/dist';
const built = new Map([['index.html', readFileSync(join(dist, 'index.html'))]]);
for (const f of readdirSync(join(dist, 'assets'))) built.set(`assets/${f}`, readFileSync(join(dist, 'assets', f)));

let same = 0;
let differ = 0;
for (const [f, body] of live) {
  const mine = built.get(f);
  if (mine && sha(mine) === sha(body)) same++;
  else {
    differ++;
    console.log(`DIFFERENT: ${f}`);
  }
}
console.log(`${same} of ${live.size} files the live page loads are byte-identical to this rebuild${differ ? `; ${differ} differ` : ''}.`);
process.exit(differ ? 1 : 0);
