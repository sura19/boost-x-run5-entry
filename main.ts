// Boost-X run 5 entry — boost-x-daily-20261207-2000
//
// What this program does, in plain terms: it hands the house the list of
// the entrant's own X posts for this bounty. The house reads POSTS.json from
// the repository itself and scores the posts through FxTwitter; nothing this
// program writes is scored. The program only has to run twice, exit 0, and
// produce the same bytes both times.
//
// It runs under Node 22 in a sandbox with no network, using only the
// standard library. It reads no files outside the repository directory and
// writes nothing outside the output directory.
//
// Local equivalent of the grader:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`boost-x-run5: ${message}`);
  process.exit(1);
}

const postsPath = join(repoDir, 'POSTS.json');

if (!existsSync(postsPath)) {
  fail(`POSTS.json not found in ${repoDir}`);
}

let payload: string;
try {
  payload = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`POSTS.json could not be read: ${(err as Error).message}`);
}

// The house only accepts 1 to 4 X post addresses, x.com or twitter.com,
// the id digits only. Refuse a malformed list here, before anything is
// written, so a bad POSTS.json fails loudly instead of being handed on.
let parsed: unknown;
try {
  parsed = JSON.parse(payload);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

const POST_ADDRESS = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  fail('POSTS.json must be an object with a "posts" array');
}

const addresses = (parsed as { posts: unknown[] }).posts;

if (addresses.length < 1 || addresses.length > 4) {
  fail(`POSTS.json must list 1 to 4 posts, found ${addresses.length}`);
}

for (const address of addresses) {
  if (typeof address !== 'string' || !POST_ADDRESS.test(address)) {
    fail(`not an X post address: ${String(address)}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POSTS.json'), payload, 'utf8');
