// Every number and award on the site and the résumé, with where to check it.
// "public record" = a reviewer can verify it on GitHub/npm without trusting me.
// "self-reported" = my own post or dashboard screenshot; the link shows it, but
// the underlying data is mine.
// Rendered at /proof and published as /claims.json. Last checked: CLAIMS_CHECKED.

export const CLAIMS_CHECKED = "2026-12-29";

export type ClaimKind = "public record" | "self-reported";

/** A question the visitor's own browser can put to GitHub or npm on /proof. */
export type Check =
  | { ask: "count"; what: string; q: string; least: number } // GitHub search
  | { ask: "pull"; repo: string; number: number }
  | { ask: "commit"; repo: string; sha: string }
  | { ask: "npm"; maintainer: string; least: number };

export interface Claim {
  /** The claim in one or two words, set large on /proof. */
  figure: string;
  claim: string;
  where: string; // where the claim appears
  kind: ClaimKind;
  sources: { label: string; url: string }[];
  checks?: Check[];
  note?: string;
}

// My own organisations and accounts, left out of the count of work for others.
const MINE = ["playlikeboy", "SH20RAJ", "sh20raj-backup", "campusloop-space", "acm-bitmesra", "stack-shade", "playlikemen", "playlikeboy-archive", "craftLayer-studio", "SopKit"];
const YEAR = `is:pr is:merged author:playlikeboy merged:>=2025-12-29 ${MINE.map((m) => `-user:${m}`).join(" ")}`;
const mergedIn = (org: string) => `is:pr is:merged author:playlikeboy org:${org}`;
const search = (q: string, type = "pullrequests") => `https://github.com/search?q=${encodeURIComponent(q)}&type=${type}`;
const EVERYWHERE = "Website, résumé, GitHub profile";

export const claims: Claim[] = [
  {
    figure: "153",
    claim: "Pull requests merged in other people's projects in the last 12 months",
    where: EVERYWHERE,
    kind: "public record",
    sources: [
      { label: "GitHub search", url: search(YEAR) },
      { label: "List on this site", url: "/open-source" },
    ],
    checks: [{ ask: "count", what: "merged since 29 December 2025", q: YEAR, least: 153 }],
    note: `Counted on 29 December 2026, without my own accounts and organisations: ${MINE.join(", ")}. The gemini-cli and MoFA fixes came from my earlier account, @SH20RAJ, and aren't in this number.`,
  },
  {
    figure: "67",
    claim: "Of those, pull requests merged in OneBusAway, across six repositories",
    where: EVERYWHERE,
    kind: "public record",
    sources: [{ label: "GitHub search", url: search(mergedIn("OneBusAway")) }],
    checks: [{ ask: "count", what: "merged in OneBusAway", q: mergedIn("OneBusAway"), least: 67 }],
    note: "go-gtfs 26, sidecar 12, vehicle-positions 11, wayfinder 10, watchdog 7, maglev 1, on 29 December 2026.",
  },
  {
    figure: "426 to 176",
    claim: "SQL queries for one OneBusAway arrivals request, before and after my change",
    where: "Website, résumé",
    kind: "public record",
    sources: [
      { label: "maglev #2237", url: "https://github.com/OneBusAway/maglev/pull/2237" },
      { label: "How it works", url: "/blog/block-lookup-memoization-in-maglev" },
    ],
    checks: [{ ask: "pull", repo: "OneBusAway/maglev", number: 2237 }],
    note: "Counted by the project's own test, TestArrivalsQueryBudget, for arrivals near a location. The test now fails above 180.",
  },
  {
    figure: "10 and 4",
    claim: "Pull requests merged in ORAS, a CNCF project, and in openZIM, the format behind Kiwix",
    where: EVERYWHERE,
    kind: "public record",
    sources: [
      { label: "ORAS search", url: search(mergedIn("oras-project")) },
      { label: "openZIM search", url: search(mergedIn("openzim")) },
    ],
    checks: [
      { ask: "count", what: "merged in ORAS", q: mergedIn("oras-project"), least: 10 },
      { ask: "count", what: "merged in openZIM", q: mergedIn("openzim"), least: 4 },
    ],
    note: "ORAS: oras-go 9, oras 1. Some of the oras-go ones carry the same fix to an older release. openZIM: warc2zim 2, youtube 1, ifixit 1.",
  },
  {
    figure: "Gemini CLI",
    claim: "A fix merged in Google's Gemini CLI",
    where: EVERYWHERE,
    kind: "public record",
    sources: [
      { label: "Pull request #20778", url: "https://github.com/google-gemini/gemini-cli/pull/20778" },
      { label: "Merged commit", url: "https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c" },
    ],
    checks: [{ ask: "commit", repo: "google-gemini/gemini-cli", sha: "f11bd3d0797f1626929b9d095efcb5816c18900c" }],
    note: "Written from @SH20RAJ, my earlier account, so GitHub shows the pull request's author as “ghost”. The commit carries my name.",
  },
  {
    figure: "MoFA",
    claim: "Three code fixes and five documentation fixes merged in MoFA, an agent framework in Rust",
    where: EVERYWHERE,
    kind: "public record",
    sources: [
      { label: "#1577", url: "https://github.com/mofa-org/mofa/pull/1577" },
      { label: "#1587", url: "https://github.com/mofa-org/mofa/pull/1587" },
      { label: "#1594", url: "https://github.com/mofa-org/mofa/pull/1594" },
    ],
    checks: [1577, 1587, 1594].map((number) => ({ ask: "pull", repo: "mofa-org/mofa", number })),
    note: "Also from @SH20RAJ. The documentation ones are #1095, #1097, #1098, #1099 and #1100.",
  },
  {
    figure: "Preact, Editor.js",
    claim: "Four fixes merged in two libraries that many websites load",
    where: EVERYWHERE,
    kind: "public record",
    sources: [
      { label: "preact #5331", url: "https://github.com/preactjs/preact/pull/5331" },
      { label: "preact #5387", url: "https://github.com/preactjs/preact/pull/5387" },
      { label: "editor.js #3040", url: "https://github.com/codex-team/editor.js/pull/3040" },
      { label: "editor.js #3049", url: "https://github.com/codex-team/editor.js/pull/3049" },
    ],
    checks: [
      { ask: "pull", repo: "preactjs/preact", number: 5331 },
      { ask: "pull", repo: "preactjs/preact", number: 5387 },
      { ask: "pull", repo: "codex-team/editor.js", number: 3040 },
      { ask: "pull", repo: "codex-team/editor.js", number: 3049 },
    ],
  },
  {
    figure: "In review",
    claim: "Pull requests open at Svelte, Prometheus, Kmesh, openZIM, Lexical, OneBusAway and others",
    where: EVERYWHERE,
    kind: "public record",
    sources: [
      { label: "GitHub search", url: search("author:playlikeboy is:pr is:open") },
      { label: "List on this site", url: "/open-source#review" },
    ],
    checks: [{ ask: "count", what: "open", q: "author:playlikeboy is:pr is:open", least: 1 }],
  },
  {
    figure: "Bugs filed",
    claim: "Bugs I reproduced and reported to Kmesh, Jaeger, ORAS, openZIM, Drizzle and JSON Schema",
    where: "Website, GitHub profile",
    kind: "public record",
    sources: [
      { label: "GitHub search", url: search("author:playlikeboy is:issue", "issues") },
      { label: "Bug journal", url: "/bugs" },
    ],
    checks: [{ ask: "count", what: "issues opened", q: "author:playlikeboy is:issue", least: 24 }],
  },
  {
    figure: "50+",
    claim: "Packages published on npm",
    where: "Older résumés and GitHub profile",
    kind: "public record",
    sources: [{ label: "npm profile", url: "https://www.npmjs.com/~sh20raj" }],
    checks: [{ ask: "npm", maintainer: "sh20raj", least: 50 }],
    note: "Counted under one npm account, sh20raj. Tomato Player is published from a second account and is not in this number.",
  },
  {
    figure: "4.3M",
    claim: "Requests SopKit served in one 30-day window, from 213,000 visits. It has 1,014 tools today",
    where: EVERYWHERE,
    kind: "self-reported",
    sources: [
      { label: "Analytics post", url: "https://www.linkedin.com/posts/sh20raj_indiedev-seo-growthhacking-activity-7392263918737498112-Adp_" },
      { label: "Live site", url: "https://sopkit.space" },
      { label: "Code", url: "https://github.com/SopKit/sopkit.github.io" },
    ],
    note: "The traffic is from the dashboards in the post, when SopKit had 605 tools. The number of tools is on its home page, checked on 30 December 2026.",
  },
  {
    figure: "5,000",
    claim: "People, roughly, at Bitotsav '26, the festival whose technology I led",
    where: EVERYWHERE,
    kind: "self-reported",
    sources: [
      { label: "Post", url: "https://www.linkedin.com/posts/sh20raj_bitotsav-2026-what-a-journey-what-a-responsibility-activity-7442608760193216512-Y_nn" },
      { label: "Case study", url: "/projects/bitotsav-2026" },
    ],
  },
  {
    figure: "35,352",
    claim: "Colleges in CampusLoop's directory, in 199 countries",
    where: EVERYWHERE,
    kind: "self-reported",
    sources: [
      { label: "Live site", url: "https://campusloop.space" },
      { label: "Code", url: "https://github.com/playlikeboy/campusloop" },
    ],
    note: "Colleges you can find in the directory, not users. Until December 2026 this site said 1,442, the number of Indian college domains it started with.",
  },
  {
    figure: "ACM",
    claim: "Joint Secretary of the ACM Student Chapter at BIT Mesra, 2026–27",
    where: "Website, résumé, GitHub profile, LinkedIn",
    kind: "self-reported",
    sources: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sh20raj/" },
      { label: "The chapter's platform, my pull request", url: "https://github.com/acm-bitmesra/acm-bitmesra.github.io/pull/3" },
    ],
  },
  {
    figure: "2025",
    claim: "Web team of Bitotsav '25: the festival site's frontend, its SEO and the first QR entry system",
    where: "Website, résumé",
    kind: "self-reported",
    sources: [
      { label: "Post", url: "https://www.linkedin.com/posts/sh20raj_bitotsav2025-bitmesra-webdevelopment-activity-7313430509747888128-vHg3" },
    ],
  },
  {
    figure: "Round 3",
    claim: "Adobe University Hackathon 2026, with OmniAudit-GEO, in a team of two",
    where: "Website, résumé",
    kind: "public record",
    sources: [
      { label: "Code and README", url: "https://github.com/playlikeboy/omniaudit" },
      { label: "Live demo", url: "https://omniaudit.streamlit.app/" },
      { label: "The challenge", url: "https://unstop.com/hackathons/crp-adobe-university-hackathon-2026-adobe-1715333" },
    ],
    note: "The README records the Round 3 submission. The final result isn't public.",
  },
  {
    figure: "Top 500",
    claim: "National shortlist of the AICTE Productization Fellowship 2025, with Kishan AI",
    where: "Website, résumé",
    kind: "self-reported",
    sources: [
      { label: "Post", url: "https://www.linkedin.com/posts/sh20raj_apf2025-yukti2025-aicte-activity-7396536427284447233-9KYM" },
      { label: "Code", url: "https://github.com/playlikeboy/KishanAI" },
    ],
  },
  {
    figure: "$100",
    claim: "Prize in an Apify hackathon, for a web scraper",
    where: "Website",
    kind: "self-reported",
    sources: [{ label: "Apify profile", url: "https://apify.com/express_kingfisher" }],
  },
  {
    figure: "Dev.to",
    claim: "Technical writing, first published there",
    where: "Website",
    kind: "self-reported",
    sources: [
      { label: "Dev.to profile", url: "https://dev.to/sh20raj" },
      { label: "Posts on this site", url: "/blog" },
    ],
  },
];
