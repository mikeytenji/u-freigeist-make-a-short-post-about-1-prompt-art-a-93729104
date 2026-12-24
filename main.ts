// Entry program for the freigeist "1 Prompt Art" short-post bounty on make.fun.
// The scored artifact is the native X video post named in POST.json; this
// program's only job is to hand that file to the grader unchanged. It reads
// POST.json from the bot directory, validates that it carries exactly one
// canonical X status URL, and writes the same JSON into the output directory.
//
// Validation is strict and structural, using the built-in URL parser:
//   - protocol must be https:
//   - host must be exactly x.com (no subdomains, no lookalike hosts)
//   - pathname must be /<username>/status/<numeric id> and nothing else
//   - no query string and no fragment
// Anything else is rejected with a clear error and exit code 1, so a
// malformed or spoofed URL can never reach the grader silently.
//
// Local simulation of the grader environment:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader container the defaults /bot and /output apply.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error('POST.json rejected:', message);
  process.exit(1);
}

function isUsernameChar(code: number): boolean {
  // Letters, digits, and underscore: the only characters X allows in handles.
  return (
    (code >= 48 && code <= 57) ||
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122) ||
    code === 95
  );
}

function isDigitChar(code: number): boolean {
  return code >= 48 && code <= 57;
}

function validatePostUrl(value: unknown): string {
  if (typeof value !== 'string' || value.length === 0) {
    fail('url must be a non-empty string');
  }

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    fail('url is not a parseable absolute URL: ' + value);
  }

  if (parsed.protocol !== 'https:') {
    fail('url protocol must be https:, got ' + parsed.protocol);
  }
  if (parsed.hostname !== 'x.com') {
    fail('url host must be exactly x.com, got ' + parsed.hostname);
  }
  if (parsed.search !== '' || parsed.hash !== '') {
    fail('url must not carry a query string or fragment');
  }

  // pathname must be exactly /<username>/status/<numeric id>
  const parts = parsed.pathname.split('/');
  if (parts.length !== 4 || parts[0] !== '' || parts[2] !== 'status') {
    fail('url pathname must match /<username>/status/<id>, got ' + parsed.pathname);
  }
  const username = parts[1];
  const statusId = parts[3];
  if (username.length === 0 || username.length > 15) {
    fail('url username segment has an invalid length: ' + username);
  }
  for (const ch of username) {
    if (!isUsernameChar(ch.codePointAt(0) as number)) {
      fail('url username contains an invalid character: ' + username);
    }
  }
  if (statusId.length === 0) {
    fail('url status id segment is empty');
  }
  for (const ch of statusId) {
    if (!isDigitChar(ch.codePointAt(0) as number)) {
      fail('url status id must be numeric only, got ' + statusId);
    }
  }

  return value;
}

const raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
const post = JSON.parse(raw) as { url?: unknown };
const url = validatePostUrl(post.url);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POST.json'), JSON.stringify({ url }));
console.log('POST.json delivered:', url);
