// The credits, one wording everywhere the package speaks: "Created by Chris Cooley · Built with fzlt ·
// Sponsored by coded.design". The author is Chris Cooley (no URL); coded.design is the sponsor, not an owner.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const readme = readFileSync("README.md", "utf8");

test("package.json: Chris Cooley is the author, with no URL; MIT", () => {
  assert.equal(pkg.author, "Chris Cooley");
  assert.equal(pkg.license, "MIT");
});

test("README: the credits line, word for word, and no coded.design ownership wording", () => {
  assert.ok(readme.includes("Created by Chris Cooley · Built with fzlt · Sponsored by [coded.design](https://coded.design/)."), "the credits line");
  assert.match(readme, /\n## Licence\n\nMIT © Chris Cooley\n/);
  assert.doesNotMatch(readme, /© [^\n]*coded\.design/, "coded.design sponsors; it does not hold the copyright");
  assert.doesNotMatch(readme, /\[Chris Cooley\]\(https:\/\/coded\.design/, "the author is not linked to the sponsor");
});

test("the name is fzlt, always lowercase: Fizlet is how it began (one paragraph) and the trademark line, both in the README", () => {
  assert.match(readme, /^# fzlt™\n/);
  assert.match(readme, /\nfzlt began as Fizlet\. /, "how it began");
  assert.match(readme, /\n\nfzlt and Fizlet are trademarks of Chris Cooley\.\n$/, "the trademark line");
  // The CHANGELOG is history and keeps the name of its time; the release workflow is not part of what an install gets.
  const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter((f) => f && !/^(CHANGELOG\.md|\.github\/workflows\/release\.yml|tests\/credits\.test\.mjs)$/.test(f));
  assert.ok(files.length > 100, "git ls-files lists the repo");
  const hits = [];
  for (const f of files) {
    let text;
    try { text = readFileSync(f, "utf8"); } catch { continue; } // a deleted, not yet committed file
    text.split("\n").forEach((l, i) => /\b(Fizlet|FZLT|Fzlt)\b/.test(l) && !(f === "README.md" && /^fzlt (began as|and) Fizlet/.test(l)) && hits.push(`${f}:${i + 1}: ${l.trim().slice(0, 120)}`));
  }
  assert.deepEqual(hits, []);
});

test("LICENSE: MIT, copyright Chris Cooley", () => {
  const license = readFileSync("LICENSE", "utf8");
  assert.match(license, /^MIT License\n\nCopyright \(c\) \d{4} Chris Cooley\n/);
});
