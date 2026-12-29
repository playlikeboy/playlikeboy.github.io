// Every number and award on the resume, with where to check it.
// "public record" = a reviewer can verify it on GitHub/npm without trusting me.
// "self-reported" = my own post or dashboard screenshot; the link shows it, but
// the underlying data is mine.
// Rendered at /proof and published as /claims.json. Last checked: 2026-12-29 (CLAIMS_CHECKED).

export const CLAIMS_CHECKED = "2026-12-29";

export type ClaimKind = "public record" | "self-reported";

export interface Claim {
  claim: string;
  where: string; // where the claim appears
  kind: ClaimKind;
  sources: { label: string; url: string }[];
  note?: string;
}

export const claims: Claim[] = [
  {
    claim: "153 merged PRs in other people's open-source projects in the last 12 months",
    where: "Portfolio, resume, GitHub README",
    kind: "public record",
    sources: [
      {
        label: "Merged PRs by @playlikeboy since 2025-12-29",
        url: "https://github.com/search?q=is%3Apr+is%3Amerged+author%3Aplaylikeboy+merged%3A%3E%3D2025-12-29+-user%3Aplaylikeboy+-user%3ASH20RAJ+-user%3Ash20raj-backup+-user%3Acampusloop-space+-user%3Aacm-bitmesra+-user%3Astack-shade+-user%3Aplaylikemen+-user%3Aplaylikeboy-archive+-user%3AcraftLayer-studio+-user%3ASopKit&type=pullrequests",
      },
      { label: "List on this site", url: "/open-source" },
    ],
    note: "Counted 2026-12-29. Excludes my own orgs and accounts: playlikeboy, SH20RAJ, sh20raj-backup, campusloop-space, acm-bitmesra, stack-shade, playlikemen, playlikeboy-archive, craftLayer-studio, SopKit. Work from my old @SH20RAJ account (gemini-cli, MoFA) is not in this count.",
  },
  {
    claim: "67 merged PRs across six OneBusAway repos",
    where: "Portfolio, resume, GitHub README",
    kind: "public record",
    sources: [
      {
        label: "Merged PRs by @playlikeboy in OneBusAway",
        url: "https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Aplaylikeboy+org%3AOneBusAway",
      },
    ],
    note: "go-gtfs 26, sidecar 12, vehicle-positions 11, wayfinder 10, watchdog 7, maglev 1 (as of 2026-12-29).",
  },
  {
    claim: "One OneBusAway arrivals request went from 426 SQL queries to 176",
    where: "Portfolio, resume",
    kind: "public record",
    sources: [
      { label: "maglev #2237", url: "https://github.com/OneBusAway/maglev/pull/2237" },
      { label: "Write-up", url: "/blog/block-lookup-memoization-in-maglev" },
    ],
    note: "Counted by the project's own query-budget test, TestArrivalsQueryBudget (arrivals for a location): 426 before the change, 176 after. The test now fails above 180.",
  },
  {
    claim: "10 merged PRs in ORAS (CNCF) and 4 in openZIM (Kiwix)",
    where: "Portfolio, resume, GitHub README",
    kind: "public record",
    sources: [
      { label: "Merged PRs in oras-project", url: "https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Aplaylikeboy+org%3Aoras-project" },
      { label: "Merged PRs in openzim", url: "https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Aplaylikeboy+org%3Aopenzim" },
    ],
    note: "ORAS: oras-go 9, oras 1. openZIM: warc2zim 2, youtube 1, ifixit 1 (as of 2026-12-29). Some oras-go PRs are backports of the same fix.",
  },
  {
    claim: "Merged fix in google-gemini/gemini-cli (#20778)",
    where: "Resume, portfolio, GitHub README",
    kind: "public record",
    sources: [
      { label: "Pull request", url: "https://github.com/google-gemini/gemini-cli/pull/20778" },
      { label: "Merged commit", url: "https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c" },
    ],
    note: "Authored as @SH20RAJ, my previous account; GitHub shows the PR author as \"ghost\". The commit carries my name.",
  },
  {
    claim: "3 merged code PRs and 5 merged docs PRs in mofa-org/mofa (Rust)",
    where: "Resume, portfolio, GitHub README",
    kind: "public record",
    sources: [
      { label: "#1577", url: "https://github.com/mofa-org/mofa/pull/1577" },
      { label: "#1587", url: "https://github.com/mofa-org/mofa/pull/1587" },
      { label: "#1594", url: "https://github.com/mofa-org/mofa/pull/1594" },
    ],
    note: "Authored as @SH20RAJ. Docs PRs: #1095, #1097, #1098, #1099, #1100.",
  },
  {
    claim: "Merged fixes in preactjs/preact (#5331, #5387) and codex-team/editor.js (#3040, #3049)",
    where: "Resume, portfolio, GitHub README",
    kind: "public record",
    sources: [
      { label: "preact #5331", url: "https://github.com/preactjs/preact/pull/5331" },
      { label: "preact #5387", url: "https://github.com/preactjs/preact/pull/5387" },
      { label: "editor.js #3040", url: "https://github.com/codex-team/editor.js/pull/3040" },
      { label: "editor.js #3049", url: "https://github.com/codex-team/editor.js/pull/3049" },
    ],
  },
  {
    claim: "Pull requests in review at Svelte, Prometheus, Kmesh, Kiwix (openZIM), ORAS, Lexical, OneBusAway and others",
    where: "Resume, portfolio, GitHub README",
    kind: "public record",
    sources: [
      { label: "Open PRs by @playlikeboy", url: "https://github.com/search?q=author%3Aplaylikeboy+is%3Apr+is%3Aopen&type=pullrequests" },
      { label: "List on this site", url: "/open-source#review" },
    ],
  },
  {
    claim: "Upstream bugs reproduced and filed (Kmesh, Jaeger, ORAS, openZIM, drizzle-orm, JSON Schema)",
    where: "Portfolio, GitHub README",
    kind: "public record",
    sources: [
      { label: "Issues by @playlikeboy", url: "https://github.com/search?q=author%3Aplaylikeboy+is%3Aissue&type=issues" },
      { label: "Bug journal", url: "/bugs" },
    ],
  },
  {
    claim: "50+ npm packages published",
    where: "Resume (older versions), GitHub README (older versions)",
    kind: "public record",
    sources: [{ label: "npm ~sh20raj", url: "https://www.npmjs.com/~sh20raj" }],
    note: "npm search for maintainer:sh20raj returned 57 packages on 2026-11-11.",
  },
  {
    claim: "SopKit: 605+ tools; 4.3M+ requests and 213K+ visits in 30 days",
    where: "Resume, portfolio, GitHub README",
    kind: "self-reported",
    sources: [
      { label: "Analytics post", url: "https://www.linkedin.com/posts/sh20raj_indiedev-seo-growthhacking-activity-7392263918737498112-Adp_" },
      { label: "Live site", url: "https://sopkit.github.io" },
      { label: "Code", url: "https://github.com/SopKit/sopkit.github.io" },
    ],
  },
  {
    claim: "Bitotsav '26: tech lead for a festival of ~5,000 participants",
    where: "Resume, portfolio, GitHub README",
    kind: "self-reported",
    sources: [
      { label: "Post", url: "https://www.linkedin.com/posts/sh20raj_bitotsav-2026-what-a-journey-what-a-responsibility-activity-7442608760193216512-Y_nn" },
      { label: "Case study", url: "/projects/bitotsav-2026" },
    ],
  },
  {
    claim: "CampusLoop: the college directory lists 35,352 colleges in 199 countries",
    where: "Resume, portfolio, GitHub README",
    kind: "self-reported",
    sources: [
      { label: "Live site", url: "https://campusloop.space" },
      { label: "Code", url: "https://github.com/playlikeboy/campusloop" },
    ],
    note: "This counts colleges listed in the directory, as shown on the home page, not users. Until December 2026 this site said 1,442, the number of Indian college domains it was seeded with.",
  },
  {
    claim: "Joint Secretary, ACM BIT Mesra (2026–27)",
    where: "Resume, portfolio, GitHub README, LinkedIn headline",
    kind: "self-reported",
    sources: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/sh20raj/" },
      { label: "Chapter platform PR", url: "https://github.com/acm-bitmesra/acm-bitmesra.github.io/pull/3" },
    ],
  },
  {
    claim: "Bitotsav '25 web team: festival site frontend, SEO and the first QR entry system",
    where: "Resume, portfolio",
    kind: "self-reported",
    sources: [
      { label: "Post", url: "https://www.linkedin.com/posts/sh20raj_bitotsav2025-bitmesra-webdevelopment-activity-7313430509747888128-vHg3" },
    ],
  },
  {
    claim: "Adobe University Hackathon 2026: reached Round 3 with OmniAudit-GEO (team of two)",
    where: "Resume, portfolio",
    kind: "public record",
    sources: [
      { label: "Repo README", url: "https://github.com/playlikeboy/omniaudit" },
      { label: "Live demo", url: "https://omniaudit.streamlit.app/" },
      { label: "Challenge", url: "https://unstop.com/hackathons/crp-adobe-university-hackathon-2026-adobe-1715333" },
    ],
    note: "The README records the Round 3 team submission. The final result is not recorded publicly.",
  },
  {
    claim: "AICTE Productization Fellowship 2025: national Top 500 (Kishan AI)",
    where: "Resume, portfolio",
    kind: "self-reported",
    sources: [
      { label: "Post", url: "https://www.linkedin.com/posts/sh20raj_apf2025-yukti2025-aicte-activity-7396536427284447233-9KYM" },
      { label: "Code", url: "https://github.com/playlikeboy/KishanAI" },
    ],
  },
  {
    claim: "Apify hackathon prize ($100) for a web-scraping actor",
    where: "Portfolio",
    kind: "self-reported",
    sources: [{ label: "Apify profile", url: "https://apify.com/express_kingfisher" }],
  },
  {
    claim: "Technical writing on Dev.to",
    where: "Portfolio",
    kind: "self-reported",
    sources: [{ label: "Dev.to profile", url: "https://dev.to/sh20raj" }],
  },
];
