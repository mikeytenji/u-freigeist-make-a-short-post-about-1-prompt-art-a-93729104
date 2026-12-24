// Entry program for the freigeist "1 Prompt Art" short-post bounty on make.fun.
// The scored artifact is the native X video post named in POST.json; this
// program's only job is to hand that file to the grader unchanged. It reads
// POST.json from the bot directory, checks that it carries a plausible X
// status URL, and writes the same JSON into the output directory.
//
// Local simulation of the grader environment:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader container the defaults /bot and /output apply.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
const post = JSON.parse(raw) as { url?: unknown };

if (typeof post.url !== 'string' || !post.url.startsWith('https://x.com/')) {
  console.error('POST.json must contain an https://x.com/ post URL');
  process.exit(1);
}
if (!post.url.includes('/status/')) {
  console.error('POST.json URL must point at a specific X status');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POST.json'), JSON.stringify({ url: post.url }));
console.log('POST.json delivered:', post.url);
