import { bugs, type Bug } from "@/data/bugs";
import {
  CONTRIBUTIONS_REFRESHED,
  communityContributions,
  mergedContributions,
  openContributions,
  upstreamDocsMerged,
  type Contribution,
} from "@/data/contributions";

export type PatchState = "merged" | "in review" | "draft";

export interface Patch extends Contribution {
  state: PatchState;
  project: string; // short project name, e.g. "gemini-cli"
  subject: string; // PR title without its conventional-commit scope noise
  bug?: Bug; // the bug this PR fixes, when it is in the bug journal
}

const shortName = (repo: string) => repo.split("/")[1];

function toPatch(c: Contribution, state: PatchState): Patch {
  return {
    ...c,
    state: c.draft ? "draft" : state,
    project: shortName(c.repo),
    subject: c.title,
    bug: bugs.find((b) => b.fixUrl === c.url),
  };
}

// Strongest first: the fixes a reviewer will recognise, then the rest grouped by
// org (OneBusAway first, newest first within an org), then work from my old
// account last.
const MERGED_ORDER = [
  "OneBusAway/maglev#2237",
  "OneBusAway/go-gtfs#74",
  "OneBusAway/watchdog#423",
  "preactjs/preact#5387",
  "codex-team/editor.js#3049",
  "WordPress/openverse#5862",
  "WordPress/openverse#5850",
  "oras-project/oras-go#1938",
  "radix-ui/primitives#4252",
  "pingdotgg/t3code#23775",
];
const LEAD_ORG = "OneBusAway";
const org = (repo: string) => repo.split("/")[0];
// Orgs in the order their newest merged PR appears in the data (newest first).
const orgOrder = [...new Set(mergedContributions.map((c) => org(c.repo)).filter((o) => o !== LEAD_ORG))];
function rank(c: Contribution): [number, number, string] {
  const featured = MERGED_ORDER.indexOf(`${c.repo}#${c.number}`);
  if (featured >= 0) return [0, featured, ""];
  if (c.formerAccount) return [3, 0, c.date];
  if (org(c.repo) === LEAD_ORG) return [1, 0, c.date];
  return [2, orgOrder.indexOf(org(c.repo)), c.date];
}
export const mergedPatches = [...mergedContributions]
  .sort((a, b) => {
    const [ta, oa, da] = rank(a);
    const [tb, ob, db] = rank(b);
    return ta - tb || oa - ob || db.localeCompare(da);
  })
  .map((c) => toPatch(c, "merged"));
export const reviewPatches = openContributions.map((c) => toPatch(c, "in review"));
export const communityPatches = communityContributions.map((c) => toPatch(c, "merged"));

export const seriesStats = {
  merged: mergedPatches.length,
  inReview: reviewPatches.filter((p) => p.state === "in review").length,
  drafts: reviewPatches.filter((p) => p.state === "draft").length,
  docsMerged: upstreamDocsMerged,
  bugsFiled: bugs.filter((b) => b.issueUrl && !b.status.startsWith("fixed (merged)")).length,
  projects: new Set([...mergedPatches, ...reviewPatches].map((p) => p.repo)).size,
};

// The distance board on the home page: a project on the left, merged pull
// requests on the right. Names a reviewer will recognise come first by count;
// everything else is one summed row, so the numbers always add up to the total.
const BOARD: { name: string; about: string; match: string }[] = [
  { name: "OneBusAway", about: "Public transit apps and data feeds", match: "OneBusAway/" },
  { name: "ORAS", about: "Tools for container registries (CNCF)", match: "oras-project/" },
  { name: "Editor.js", about: "Block-style text editor", match: "codex-team/editor.js" },
  { name: "openZIM", about: "Offline websites for Kiwix", match: "openzim/" },
  { name: "MoFA", about: "AI agent framework in Rust", match: "mofa-org/" },
  { name: "Preact", about: "UI library", match: "preactjs/preact" },
  { name: "Openverse", about: "WordPress search for open media", match: "WordPress/openverse" },
  { name: "Gemini CLI", about: "Google's terminal AI agent", match: "google-gemini/gemini-cli" },
  { name: "Radix UI", about: "Accessible React components", match: "radix-ui/" },
];
const boardRows = BOARD.map((b) => ({ ...b, count: mergedPatches.filter((p) => p.repo.startsWith(b.match)).length }));
const others = mergedPatches.filter((p) => !BOARD.some((b) => p.repo.startsWith(b.match)));
export const board = {
  rows: boardRows,
  others: { count: others.length, projects: new Set(others.map((p) => p.repo)).size },
};

// Merged work grouped by project owner, biggest first, for /open-source.
export const mergedByOrg = [...new Set(mergedPatches.map((p) => org(p.repo)))]
  .map((name) => ({ name, patches: mergedPatches.filter((p) => org(p.repo) === name).sort((a, b) => b.date.localeCompare(a.date)) }))
  .sort((a, b) => b.patches.length - a.patches.length);

// Merged pull requests per calendar month, first month with a merge to the
// last refresh, empty months included.
const month = (iso: string) => iso.slice(0, 7);
const firstMonth = mergedPatches.map((p) => month(p.date)).sort()[0];
const lastMonth = month(CONTRIBUTIONS_REFRESHED);
export const mergesByMonth: { month: string; short: string; long: string; count: number }[] = [];
for (let [y, m] = firstMonth.split("-").map(Number); ; m === 12 ? (y++, (m = 1)) : m++) {
  const key = `${y}-${String(m).padStart(2, "0")}`;
  const name = (style: "short" | "long") => new Date(Date.UTC(y, m - 1)).toLocaleDateString("en-GB", { month: style, timeZone: "UTC" }).replace("Sept", "Sep");
  mergesByMonth.push({ month: key, short: name("short"), long: `${name("long")} ${y}`, count: mergedPatches.filter((p) => month(p.date) === key).length });
  if (key === lastMonth) break;
}
