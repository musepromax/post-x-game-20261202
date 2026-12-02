// main.ts — entry program for the make.fun post-x bounty.
// Reads POST.json (the X post carrying this entry's video), validates that it
// names a real X post, and copies it to the output directory the harness
// reads. Node 22+, standard library only, no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");

const postPath = join(root, "POST.json");
let post;
try {
  post = JSON.parse(readFileSync(postPath, "utf8"));
} catch (err) {
  console.error(`cannot read POST.json: ${err.message}`);
  process.exit(1);
}

const url = typeof post?.url === "string" ? post.url.trim() : "";
// Catch the template form explicitly: "<handle>" / "<id>" are literal
// placeholders, not a posted address, and deserve their own message.
if (url.includes("<handle>") || url.includes("<id>")) {
  console.error(
    "POST.json still holds the template address " +
      "https://x.com/<handle>/status/<id>. Post the video first, " +
      "then put its real address in POST.json and run me again.",
  );
  process.exit(1);
}
// X also serves a post at /i/web/status/<id> (the share-sheet link form), so
// accept that too. The gate refuses a non-post url, so fail fast here instead
// of wasting a submission on a placeholder address.
const ok =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+/.test(url) ||
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/i\/web\/status\/\d+/.test(url);
if (!ok) {
  console.error(
    "POST.json does not name a real X post yet: expected " +
      "https://x.com/<handle>/status/<id>. Post the video first, " +
      "then put its address in POST.json and run me again.",
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), JSON.stringify({ url }, null, 2) + "\n");
console.log(`OK: ${url} -> ${join(outDir, "POST.json")}`);
