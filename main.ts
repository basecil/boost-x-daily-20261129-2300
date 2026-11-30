// Boost-X daily entry: validates POSTS.json and writes a summary.
// Node 22+, standard library only, no network, deterministic.
// Grader runs: node /bot/main.ts  (repo read-only at /bot).
// The score itself is read by the house from X via FxTwitter; this
// program only proves the handed-in post list is well formed.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const POST_URL_RE =
  /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

type PostsFile = { posts: string[] };

function main(): void {
  const root = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(root, "POSTS.json"), "utf8");
  const data = JSON.parse(raw) as PostsFile;

  const posts: string[] = Array.isArray(data.posts) ? data.posts : [];
  const checked = posts.map((url) => ({
    url,
    valid: POST_URL_RE.test(url),
  }));
  const allValid = checked.every((c) => c.valid);
  const inRange = posts.length >= 1 && posts.length <= 4;

  const summary = {
    competition: "boost-x-daily-20261129-2300",
    postCount: posts.length,
    inRange,
    allValid,
    ok: inRange && allValid,
    posts: checked,
  };

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(root, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(
    join(outDir, "summary.json"),
    JSON.stringify(summary, null, 2) + "\n",
    "utf8",
  );

  console.log(JSON.stringify(summary));
  if (!summary.ok) {
    process.exitCode = 1;
  }
}

main();
