// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261201-0600), Node 22, standard library only.
//
// The entry itself is the set of X posts named in POSTS.json at this
// repository's root: public posts by @falkenfikran, each one a quote of a
// different post by @makefunai, each carrying make.fun, the @makefunai tag
// and the account's play code in its own words. The house reads POSTS.json
// from the repository and reads the posts' counts from X, so all this
// program has to do is hand POSTS.json over: copy it from the bot directory
// to the output directory and exit 0.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, 'POSTS.json');
try {
  copyFileSync(join(botDir, 'POSTS.json'), target);
} catch (err) {
  console.error(`could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

// Fail loudly here rather than at the house: the copied file must parse and
// name at least one post.
try {
  const parsed = JSON.parse(readFileSync(target, 'utf8')) as { posts?: unknown };
  if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
    throw new Error('POSTS.json holds no posts list');
  }
} catch (err) {
  console.error(`POSTS.json is not usable: ${(err as Error).message}`);
  process.exit(1);
}
