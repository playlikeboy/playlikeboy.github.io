import { bugs, type Bug } from "@/data/bugs";
import {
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
