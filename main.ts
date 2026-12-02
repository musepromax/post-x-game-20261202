import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

function fail(message: string): never {
  console.error('error: ' + message);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const postPath = join(here, 'POST.json');

let raw: string;
try {
  raw = readFileSync(postPath, 'utf8');
} catch {
  fail('could not read POST.json next to main.ts');
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch {
  fail('POST.json is not valid JSON');
}

const url = (data as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || url.length === 0) {
  fail('POST.json must contain a "url" string naming the X post');
}

if (url.includes('<handle>') || url.includes('<id>') || url.includes('<')) {
  fail('POST.json still has the placeholder template address — replace <handle> and <id> with the real X post URL before running');
}

let parsed: URL;
try {
  parsed = new URL(url);
} catch {
  fail('POST.json url is not a valid URL: ' + url);
}

const host = parsed.hostname.toLowerCase();
const okHost = host === 'x.com' || host === 'twitter.com' ||
  host === 'www.x.com' || host === 'www.twitter.com' ||
  host === 'mobile.x.com' || host === 'mobile.twitter.com';
if (!okHost) {
  fail('POST.json url must point to x.com or twitter.com, got host: ' + parsed.hostname);
}

const parts = parsed.pathname.split('/').filter(Boolean);
const isStatusPath =
  (parts.length === 3 && parts[1] === 'status' && /^\d+$/.test(parts[2])) ||
  (parts.length === 4 && parts[0] === 'i' && parts[1] === 'web' && parts[2] === 'status' && /^\d+$/.test(parts[3]));
if (!isStatusPath) {
  fail('POST.json url must look like https://x.com/<handle>/status/<id>, got: ' + url);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  fail('MAKEFUN_OUTPUT_DIR is not set');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POST.json'), raw!);
console.log('OK: entry post ' + url);
