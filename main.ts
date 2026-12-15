// Boost-X entry copier: validates POSTS.json and copies it to the output dir.
// The house reads the posts themselves from X; this program only has to run
// cleanly twice and write identical bytes both times.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const source = join(botDir, "POSTS.json");
const raw = readFileSync(source, "utf8");
const parsed: unknown = JSON.parse(raw);

function fail(message: string): never {
  throw new Error(`POSTS.json: ${message}`);
}

if (typeof parsed !== "object" || parsed === null) fail("not an object");
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) fail("posts is not a list");
if (posts.length < 1 || posts.length > 4) fail("needs 1 to 4 posts");

const postUrl = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seenIds = new Set<string>();
let handle: string | null = null;
for (const post of posts) {
  const match = typeof post === "string" ? postUrl.exec(post) : null;
  if (!match) fail(`bad post address: ${String(post)}`);
  const [, , , author, id] = match;
  if (handle === null) handle = author.toLowerCase();
  if (author.toLowerCase() !== handle) fail("posts must share one X account");
  if (seenIds.has(id)) fail(`post listed twice: ${id}`);
  seenIds.add(id);
}

mkdirSync(outDir, { recursive: true });
// Re-serialize canonically so both grader runs write byte-identical output
// regardless of whitespace in the committed file.
const canonical = JSON.stringify({ posts }, null, 2) + "\n";
writeFileSync(join(outDir, "POSTS.json"), canonical);
console.log(`wrote ${posts.length} post(s) by @${handle} to ${outDir}`);
