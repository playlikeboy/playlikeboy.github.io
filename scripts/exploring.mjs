// Refreshes the star counts on /exploring: src/data/exploring-stars.json.
// Usage: node scripts/exploring.mjs   (set GITHUB_TOKEN if GitHub's anonymous limit is used up)
import { readFileSync, writeFileSync } from "node:fs";

const file = "src/data/exploring-stars.json";
const listed = [...readFileSync("src/data/exploring.ts", "utf8").matchAll(/repo: "([^"]+)"/g)].map((m) => m[1]);
const repos = ["anomalyco/blood", "rust-lang/rust", ...listed];
const headers = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};

const counts = await Promise.all(
  repos.map(async (repo) => {
    const res = await fetch(`https://api.github.com/repos/${repo}`, { headers });
    if (!res.ok) throw new Error(`${repo}: ${res.status}`);
    const { full_name, stargazers_count, archived } = await res.json();
    if (full_name !== repo) console.warn(`${repo} is now ${full_name}`);
    if (archived) console.warn(`${repo} is archived`);
    return [repo, stargazers_count];
  }),
);
writeFileSync(file, `${JSON.stringify({ date: new Date().toISOString().slice(0, 10), stars: Object.fromEntries(counts) }, null, 2)}\n`);
console.log(`${counts.length} repositories counted`);
