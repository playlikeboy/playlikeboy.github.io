import type { DiagramName } from "@/components/fix-diagram";
import { shots, type Shot } from "@/data/shots";

// Products shown on the home page. Every number here must have a row in
// src/data/claims.ts.
export interface Venture {
  name: string;
  line: string;
  body: string;
  shot: Shot;
  study: string;
  live: string;
  code?: string;
  source?: { label: string; href: string };
}

export const campusloop: Venture = {
  name: "CampusLoop",
  line: "The social app for college students, with a tick for the real ones.",
  body: "Campus feed, confessions, events, free courses with past papers, and chat. Anyone can join; a college email or GitHub Student Pack earns the verified tick. The directory lists 35,352 colleges in 199 countries.",
  shot: shots.campusloop,
  study: "/projects/campusloop",
  live: "https://campusloop.space",
  code: "https://github.com/playlikeboy/campusloop",
};

export const ruxs: Venture = {
  name: "RUXs",
  line: "One app for a neighbourhood.",
  body: "Kids' classes, local stores, and daily tiffin, water and milk. Households change an order before the daily cutoff; vendors get a morning run sheet and monthly bills from a ledger nobody can edit after the fact.",
  shot: shots.ruxs,
  study: "/projects/ruxs",
  live: "https://ruxs.in",
  code: "https://github.com/playlikeboy/ruxs",
};

export const products: Venture[] = [
  {
    name: "SopKit",
    line: "Browser tools for PDFs, images, text and code.",
    body: "Files are processed on the visitor's own device. It served 4.3M requests and 213K visits in one 30-day window.",
    shot: shots.sopkit,
    study: "/projects/sopkit",
    live: "https://sopkit.github.io",
    source: { label: "Traffic source", href: "https://www.linkedin.com/posts/sh20raj_indiedev-seo-growthhacking-activity-7392263918737498112-Adp_" },
  },
  {
    name: "IndexFast",
    line: "Gets new pages into search engines.",
    body: "Watches a sitemap and submits new URLs through IndexNow, Bing and Search Console. An AI agent can run all of it through the MCP server, API or CLI.",
    shot: shots.indexfast,
    study: "/projects/indexfast",
    live: "https://indexfast.co",
    code: "https://github.com/playlikeboy/indexfast",
  },
  {
    name: "Daksha",
    line: "An assistant that remembers your life.",
    body: "Write, talk or record your day, then ask about it later. Answers link to the entry they came from.",
    shot: shots.daksha,
    study: "/projects/daksha",
    live: "https://daksha.life",
    code: "https://github.com/playlikeboy/daksha",
  },
  {
    name: "SketchFlow",
    line: "Diagrams and notes saved to your own GitHub repo.",
    body: "Excalidraw and a notes editor side by side. Each save is one commit.",
    shot: shots.sketchflow,
    study: "/projects/sketchflow",
    live: "https://sketchflow.space",
    code: "https://github.com/playlikeboy/sketchflow",
  },
  {
    name: "ScriptlyStore",
    line: "A marketplace for production-ready code.",
    body: "Prices are recomputed on the server, and a download unlocks only after the payment is verified.",
    shot: shots.scriptly,
    study: "/projects/scriptly",
    live: "https://scriptly.store",
    code: "https://github.com/playlikeboy/scriptly.store",
  },
];

export const raj: Venture = {
  name: "RAJ: Calcutta 1940",
  line: "An open-world crime story that runs in a browser tab.",
  body: "36 missions across 15 districts of 1940 Calcutta, with trams, monsoon weather and the Hooghly pontoon bridge. Built from scratch in Three.js, playable with a keyboard or touch.",
  shot: shots.raj,
  study: "/projects/raj",
  live: "https://raj.campusloop.space",
  code: "https://github.com/playlikeboy/RAJ",
};

// Fixes picked for the home page: what was wrong and what changed, in plain words.
export const fixes: { project: string; lang: string; state: "merged" | "in review"; title: string; body: string; pr: string; prLabel: string; diagram: DiagramName; post?: string }[] = [
  {
    project: "OneBusAway Maglev",
    lang: "Go",
    state: "merged",
    title: "One arrivals request ran 426 SQL queries. Now it runs 176.",
    body: "The server repeated the same schedule lookups for every sibling trip. I cached them for the length of a request and lowered the query budget that CI enforces.",
    pr: "https://github.com/OneBusAway/maglev/pull/2237",
    prLabel: "#2237",
    diagram: "queries",
    post: "/blog/block-lookup-memoization-in-maglev",
  },
  {
    project: "Gemini CLI",
    lang: "TypeScript",
    state: "merged",
    title: "Cancelling a turn left a model request running.",
    body: "The cancel signal stopped just before the chat-compression call. I passed it the rest of the way, so Ctrl+C now stops both.",
    pr: "https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c",
    prLabel: "commit f11bd3d",
    diagram: "cancel",
    post: "/blog/cancelling-a-turn-in-gemini-cli",
  },
  {
    project: "ORAS",
    lang: "Go",
    state: "merged",
    title: "Registry mirrors were asked for the wrong path.",
    body: "Mirror locations were paired with the rewritten repository name, so pulls hit a 404 and fell back. They now resolve against the prefix that matched.",
    pr: "https://github.com/oras-project/oras-go/pull/1861",
    prLabel: "#1861",
    diagram: "mirror",
    post: "/blog/registry-mirrors-asked-for-the-wrong-path",
  },
  {
    project: "Editor.js",
    lang: "TypeScript",
    state: "merged",
    title: "Converting a block removed its bold, italics and links.",
    body: "The new block's field rules were read as a list of allowed tags, so every inline tag was stripped. Formatting now survives the conversion.",
    pr: "https://github.com/codex-team/editor.js/pull/3049",
    prLabel: "#3049",
    diagram: "convert",
    post: "/blog/converting-a-block-lost-its-bold",
  },
  {
    project: "MoFA",
    lang: "Rust",
    state: "merged",
    title: "A bad cron schedule could panic the scheduler.",
    body: "The background task parsed the expression with unwrap(). A bad one is now logged with the reason, and only that schedule stops.",
    pr: "https://github.com/mofa-org/mofa/pull/1577",
    prLabel: "#1577",
    diagram: "cron",
  },
  {
    project: "Kmesh",
    lang: "Go",
    state: "in review",
    title: "Arguments it couldn't parse crashed the network plugin.",
    body: "The plugin dereferenced a nil result instead of passing the previous one through, which its own comment said it would do.",
    pr: "https://github.com/kmesh-net/kmesh/pull/1989",
    prLabel: "#1989",
    diagram: "nil",
    post: "/blog/kmesh-cni-nil-crash",
  },
];
