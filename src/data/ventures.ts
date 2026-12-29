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
  body: "A campus feed, free courses with notes and past papers, events and chat. Anyone can join, and a college email earns the tick. The directory lists 35,352 colleges in 199 countries.",
  shot: shots.campusloop,
  study: "/projects/campusloop",
  live: "https://campusloop.space",
  code: "https://github.com/playlikeboy/campusloop",
};

export const ruxs: Venture = {
  name: "RUXs",
  line: "One app for your neighbourhood.",
  body: "Kids' classes, a store, and daily tiffin, water and milk on one monthly bill. Families skip a day in a tap, vendors get a list every morning, and the ledger behind it can be added to but never edited.",
  shot: shots.ruxs,
  study: "/projects/ruxs",
  live: "https://ruxs.in",
  code: "https://github.com/playlikeboy/ruxs",
};

export const products: Venture[] = [
  {
    name: "SopKit",
    line: "1,014 free tools for PDFs, images, text and code.",
    body: "Most of them work on your own device, so there is almost no server behind it. In one 30-day window it answered 4.3 million requests.",
    shot: shots.sopkit,
    study: "/projects/sopkit",
    live: "https://sopkit.space",
    source: { label: "Traffic source", href: "https://www.linkedin.com/posts/sh20raj_indiedev-seo-growthhacking-activity-7392263918737498112-Adp_" },
  },
  {
    name: "IndexFast",
    line: "You ship pages. It gets them found.",
    body: "It watches your sitemap and submits new pages the way each search engine asks. An AI agent can run all of it.",
    shot: shots.indexfast,
    study: "/projects/indexfast",
    live: "https://indexfast.co",
    code: "https://github.com/playlikeboy/indexfast",
  },
  {
    name: "Daksha",
    line: "An assistant that remembers your life.",
    body: "Write, talk or record your day, then ask about it later. Every answer links to the entry it came from.",
    shot: shots.daksha,
    study: "/projects/daksha",
    live: "https://daksha.life",
    code: "https://github.com/playlikeboy/daksha",
  },
  {
    name: "SketchFlow",
    line: "Diagrams and notes saved to your own GitHub repo.",
    body: "A canvas on one side, notes on the other. Each save is one commit, so your drawings outlive the app.",
    shot: shots.sketchflow,
    study: "/projects/sketchflow",
    live: "https://sketchflow.space",
    code: "https://github.com/playlikeboy/sketchflow",
  },
  {
    name: "ScriptlyStore",
    line: "A marketplace for production-ready code.",
    body: "Templates, scripts and UI kits. The server works out every price, and a file opens only for the person who paid.",
    shot: shots.scriptly,
    study: "/projects/scriptly",
    live: "https://scriptly.store",
    code: "https://github.com/playlikeboy/scriptly.store",
  },
];

export const raj: Venture = {
  name: "RAJ: Calcutta 1940",
  line: "An open-world crime story that runs in a browser tab.",
  body: "36 missions across 15 districts of 1940 Calcutta, with trams, a monsoon and the pontoon bridge over the Hooghly. I wrote it from scratch in Three.js, and it plays on a phone too.",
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
    body: "The server looked up the same schedules again for every related trip. I made it remember them for the length of a request, and lowered the limit its tests enforce.",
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
    body: "The cancel signal stopped just before the call that shortens the chat. I passed it the rest of the way, so Ctrl+C now stops both.",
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
    body: "A mirror's address was joined to a name that had already been rewritten, so every pull got a 404 and fell back. It now starts from the part that matched.",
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
    body: "The new block's field rules were read as a list of allowed tags, so everything else was stripped. Formatting now survives.",
    pr: "https://github.com/codex-team/editor.js/pull/3049",
    prLabel: "#3049",
    diagram: "convert",
    post: "/blog/converting-a-block-lost-its-bold",
  },
  {
    project: "MoFA",
    lang: "Rust",
    state: "merged",
    title: "One bad schedule could crash the scheduler.",
    body: "The code assumed every cron expression was valid. A bad one is now logged with the reason, and only that schedule stops.",
    pr: "https://github.com/mofa-org/mofa/pull/1577",
    prLabel: "#1577",
    diagram: "cron",
  },
  {
    project: "Kmesh",
    lang: "Go",
    state: "in review",
    title: "Arguments it couldn't read crashed the network plugin.",
    body: "It used a result it didn't have, instead of passing the previous one on, which is what its own comment said it would do.",
    pr: "https://github.com/kmesh-net/kmesh/pull/1989",
    prLabel: "#1989",
    diagram: "nil",
    post: "/blog/kmesh-cni-nil-crash",
  },
];
