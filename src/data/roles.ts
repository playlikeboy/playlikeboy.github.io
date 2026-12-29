import type { DiagramName } from "@/components/fix-diagram";
import { shots, type Shot } from "@/data/shots";

// One page per role (/roles/sde, fde, devops, ai, fullstack, founding), so a
// reviewer sees the evidence for that role first. Send the matching link with an
// application.
//
// Keep it factual: every item links to something a reviewer can open, and every
// number has a row in src/data/claims.ts. Pull request states were last checked
// on 2026-12-30; refresh them together with src/data/contributions.ts.

export interface RoleEvidence {
  title: string;
  detail: string;
  href: string;
  /** Where the link goes, in words. */
  link: string;
  status?: "merged" | "in review" | "live" | "in progress";
  /** A capture of the product, or a drawing of the bug. */
  shot?: Shot;
  diagram?: DiagramName;
}

export interface Role {
  slug: string;
  short: string;
  title: string;
  headline: string;
  summary: string;
  lookingFor: string;
  evidence: RoleEvidence[];
  stack: string[];
  howIWork: string[];
}

const PR = (repo: string, n: number) => `https://github.com/${repo}/pull/${n}`;

const E = {
  maglev: { title: "One request ran 426 SQL queries. Now it runs 176.", detail: "OneBusAway's Go server looked up the same schedules again for every related trip. I made it remember them for the length of a request, and lowered the limit its tests enforce so it can't creep back.", href: "/blog/block-lookup-memoization-in-maglev", link: "How it works", status: "merged", diagram: "queries" },
  gemini: { title: "Cancel now means cancel in Google's Gemini CLI", detail: "Ctrl+C stopped the answer on screen but not the request compressing the chat behind it. I followed the cancel signal to where it was dropped and passed it on.", href: "/projects/gemini-cli", link: "Case study", status: "merged", diagram: "cancel" },
  oras: { title: "Ten merged pull requests in ORAS, a CNCF project", detail: "The Go library many tools use to talk to container registries. The main one: mirrors were asked for a path that didn't exist, so every pull fell back to the main registry.", href: "/blog/registry-mirrors-asked-for-the-wrong-path", link: "Read about the mirror bug", status: "merged", diagram: "mirror" },
  editor: { title: "Bold text that survived in Editor.js", detail: "Turning a paragraph into a quote stripped its bold, italics and links. The new block's field rules were being read as a list of allowed tags.", href: "/blog/converting-a-block-lost-its-bold", link: "Read the write-up", status: "merged", diagram: "convert" },
  mofa: { title: "A typo in a schedule no longer crashes MoFA", detail: "The Rust agent framework assumed every cron expression was valid. A bad one now gets a clear error, and the other schedules keep running.", href: PR("mofa-org/mofa", 1577), link: "Pull request #1577", status: "merged", diagram: "cron" },
  kmesh: { title: "Four fixes waiting at Kmesh, a Kubernetes service mesh", detail: "A crash in the network plugin, DNS loops that piled up for as long as the process ran, commands reported as failed when they had worked, and a label that two programs read differently.", href: "/blog/kmesh-cni-nil-crash", link: "Read about the crash", status: "in review", diagram: "nil" },
  t3: { title: "No more false alarms in T3 Code", detail: "On Windows, a file being read was enough to announce “keybindings updated”. It now speaks up only when something has changed.", href: PR("pingdotgg/t3code", 23775), link: "Pull request #23775", status: "merged" },
  bitotsav: { title: "I led the platform for a festival of 5,000 people", detail: "Site, registration, teams, points and admin for Bitotsav '26, and gates that kept checking passes with no mobile network. I took the requirements, led the build and ran it live.", href: "/projects/bitotsav-2026", link: "Case study", diagram: "gate" },
  sopkit: { title: "SopKit: 1,014 tools, 4.3 million requests in 30 days", detail: "Most of the tools work on the visitor's own device, so traffic like that needs almost no server. The traffic is self-reported, from one 30-day window.", href: "/projects/sopkit", link: "Case study", status: "live", shot: shots.sopkit },
  campusloop: { title: "CampusLoop: a social app for college students", detail: "A campus feed, free courses, events and chat, on the web and as an Android beta. A college email earns a verified tick, and verified students can post without their name.", href: "/projects/campusloop", link: "Case study", status: "live", shot: shots.campusloop },
  ruxs: { title: "RUXs: one app for a neighbourhood", detail: "Kids' classes, a store, and daily tiffin, water and milk on one monthly bill. Money is kept in whole paise in a ledger that can be added to but never edited.", href: "/projects/ruxs", link: "Case study", status: "live", shot: shots.ruxs },
  sketchflow: { title: "SketchFlow: diagrams that live in your own GitHub repo", detail: "Drawing and notes side by side. Edits are kept in the browser as you type, and each save becomes one commit, so a save can never be half done.", href: "/projects/sketchflow", link: "Case study", status: "live", shot: shots.sketchflow },
  scriptly: { title: "ScriptlyStore: payments the browser can't fake", detail: "The server works out every price again before charging, and a file can be downloaded only after the payment has been verified.", href: "/projects/scriptly", link: "Case study", status: "live", shot: shots.scriptly },
  indexfast: { title: "IndexFast: a tool that AI agents can run", detail: "It finds pages that search engines haven't, and submits them. The MCP server, API, command line and dashboard share one core, and errors come back as something an agent can read and act on.", href: "/blog/an-mcp-server-agents-can-use", link: "How I designed it for agents", status: "live", shot: shots.indexfast },
  daksha: { title: "Daksha: ask your own life a question", detail: "Keep a journal by writing, voice or video, then ask about it. Answers link to the entries they came from, and if there is nothing there, it says so.", href: "/projects/daksha", link: "Case study", status: "live", shot: shots.daksha },
  kishan: { title: "Kishan AI: a crop doctor inside Telegram", detail: "A farmer sends a photo and gets a diagnosis, with weather and market prices, in an app they already have. It made the national Top 500 of the AICTE Productization Fellowship 2025.", href: "https://github.com/playlikeboy/KishanAI", link: "Code" },
  dhwani: { title: "A site for the college music society", detail: "Dhwani's team isn't technical and their event had a fixed date. I took the requirements, designed it, built it and delivered it in time.", href: "https://dhwanibitmesra.in", link: "dhwanibitmesra.in", status: "live" },
  omniaudit: { title: "OmniAudit: how visible is a brand to AI search?", detail: "It audits a site and turns the findings into a score. Built with one teammate, it reached Round 3 of the Adobe University Hackathon 2026.", href: "https://github.com/playlikeboy/omniaudit", link: "Code" },
  cicd: { title: "This site builds, deploys and watches itself", detail: "Every push is built and deployed with only the permissions it needs, then mirrored to GitLab. A scheduled job checks my products and publishes the history.", href: "/status", link: "See the uptime record", status: "live" },
  acm: { title: "Joint Secretary of BIT Mesra's ACM chapter", detail: "I built the chapter's platform, with verified profiles and rankings for its members.", href: PR("acm-bitmesra/acm-bitmesra.github.io", 3), link: "Pull request #3" },
  writing: { title: "I explain things to people who don't code", detail: "I've presented system designs to college leadership, and I write about bugs and products in plain words.", href: "/blog", link: "Read the posts" },
} satisfies Record<string, RoleEvidence>;

export const roles: Role[] = [
  {
    slug: "sde",
    short: "SDE",
    title: "Software Development Engineer",
    headline: "My code gets past reviewers who have never met me.",
    summary: "Most of my proof is in other people's projects. I read a codebase I don't know, find the real cause, fix it with a test and get it through review. I also run my own products, so I know what happens after the merge.",
    lookingFor: "Internships and new-grad roles on product or infrastructure teams",
    evidence: [E.maglev, E.gemini, E.oras, E.sopkit, E.mofa],
    stack: ["Go", "TypeScript", "JavaScript", "Python", "C++", "Rust", "SQL", "React", "Next.js", "Node.js", "PostgreSQL", "Redis", "Git"],
    howIWork: ["I make the bug happen before I touch the code.", "I keep changes small and tested, so a reviewer can say yes quickly.", "I listen in review. I don't defend a first draft."],
  },
  {
    slug: "fde",
    short: "FDE",
    title: "Forward Deployed Engineer",
    headline: "I build next to the people who'll use it, by their date.",
    summary: "Unclear requirements, messy data and a deadline that won't move: that's how every project of mine with real users on the other side has gone. I like that part.",
    lookingFor: "Forward deployed, solutions and early engineering roles where I own a customer's problem from start to finish",
    evidence: [E.bitotsav, E.kishan, E.indexfast, E.dhwani, E.writing],
    stack: ["TypeScript", "Python", "Next.js", "FastAPI", "PostgreSQL", "OpenAI, Claude and Gemini APIs", "RAG", "MCP", "Cloudflare Workers", "SQL"],
    howIWork: ["I start from the user's day, not from the architecture.", "I ship the smallest thing that works on site, then make it sturdy.", "I plan for the bad day first: no network, wrong data, a changed plan."],
  },
  {
    slug: "devops",
    short: "DevOps",
    title: "DevOps / Platform Engineer",
    headline: "I care about what happens after the merge.",
    summary: "I fix bugs in the tools platform teams run, such as container registries and a service mesh, and I deploy and operate my own services with pipelines I wrote.",
    lookingFor: "DevOps, platform, SRE and infrastructure internships or new-grad roles",
    evidence: [E.oras, E.kmesh, E.cicd, E.maglev, E.bitotsav],
    stack: ["Linux", "Bash", "Docker", "GitHub Actions", "GitLab CI", "Cloudflare Workers", "Prometheus", "PostgreSQL", "Redis", "Go", "TypeScript"],
    howIWork: ["Bad config should fail loudly, at startup.", "I automate the deploy before the second deploy.", "I assume the network will fail, and decide now what happens then."],
  },
  {
    slug: "ai",
    short: "AI",
    title: "AI Engineer",
    headline: "I build with language models, and I fix the tools other AI engineers use.",
    summary: "My fixes are merged in Google's Gemini CLI, T3 Code and MoFA, an agent framework in Rust. In my own products I run retrieval, an MCP server and APIs that agents call.",
    lookingFor: "AI engineering, applied AI and LLM product roles, as an intern or a new grad",
    evidence: [E.gemini, E.indexfast, E.daksha, E.mofa, E.t3, E.omniaudit],
    stack: ["Python", "TypeScript", "Rust", "OpenAI, Claude and Gemini APIs", "RAG", "Vector search", "Model Context Protocol", "AI SDK", "FastAPI", "Cloudflare Workers"],
    howIWork: ["I treat a model's output as untrusted input.", "I write tool replies a model can act on: what happened, and what to do next.", "I test on real data before I tune a prompt."],
  },
  {
    slug: "fullstack",
    short: "Full-stack",
    title: "Full-Stack / Product Engineer",
    headline: "From an empty repo to people using it, every layer is mine.",
    summary: "I've built and run products for students, neighbourhoods and developers on my own: database, API, interface, payments, deploys and support. My frontend fixes are merged in Preact, Editor.js and Radix UI.",
    lookingFor: "Full-stack, product and frontend internships or new-grad roles",
    evidence: [E.campusloop, E.ruxs, E.editor, E.sketchflow, E.scriptly, E.sopkit],
    stack: ["TypeScript", "React", "Next.js", "Svelte", "Tailwind CSS", "Node.js", "Hono", "PostgreSQL", "Drizzle", "Redis", "Razorpay", "Cloudflare Workers", "Playwright"],
    howIWork: ["Money and data have to be right before anything has to be pretty.", "The database does the filtering. The browser handles what you touch.", "I give a thin slice to real users, then widen it."],
  },
  {
    slug: "founding",
    short: "Founding",
    title: "Founding Engineer",
    headline: "I've started things from zero, and stayed to run them.",
    summary: "I founded my products and I'm the only engineer on each, so billing, outages and support are mine as well. In college I went from one person on the festival's web team to leading its whole platform a year later.",
    lookingFor: "Early roles at startups, or new products inside larger companies",
    evidence: [E.campusloop, E.bitotsav, E.ruxs, E.indexfast, E.sopkit, E.acm],
    stack: ["TypeScript", "Next.js", "PostgreSQL", "Drizzle", "Cloudflare Workers", "Razorpay", "MCP", "Python", "Go"],
    howIWork: ["I talk to the user before I write the schema.", "I launch to one group I can serve well, then widen.", "If it breaks at 2 a.m., it's mine to fix."],
  },
];

export function getRole(slug: string) {
  return roles.find((role) => role.slug === slug);
}
