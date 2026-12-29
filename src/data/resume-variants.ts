// The text of every résumé: one general version and one per role. Two things are
// built from it: the /resume pages, and the LaTeX files in resume/ that become
// the PDFs in public/ (npm run resume:pdf).
//
// Plain text, with two marks: **bold** and [label](https://link).
// No imports here, so Node can read this file directly.
//
// Rules that keep a résumé readable in ten seconds, and by software:
// - the headline says the role and that I'm available, on one line
// - work other people reviewed comes first, with the result before the method
// - a bullet starts with what I did and is at most two printed lines
// - spell a skill the way job adverts do, and only list what a bullet or a repo proves
// - nothing may appear in one version that isn't true in all of them, and every
//   number needs a row in src/data/claims.ts

export type Variant = "general" | "sde" | "fde" | "devops" | "ai" | "fullstack" | "founding";

/** Somewhere I did work: who for, what as, where and when. */
export interface Job { org: string; about: string; title: string; tech?: string; place: string; when: string; points: string[] }
export interface Project { name: string; tech: string; link: string; points: string[] }
export interface ResumeSpec { role: string; open: string; experience: Job[]; projects: Project[]; skills: [string, string][]; awards: string[] }

export const PERSON = {
  name: "Shaswat Raj",
  place: "Ranchi, India",
  email: "sh20raj@gmail.com",
  links: ["playlikeboy.github.io", "github.com/playlikeboy", "linkedin.com/in/sh20raj"],
};

export const EDUCATION = {
  school: "Birla Institute of Technology, Mesra",
  degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
  place: "Ranchi, India",
  when: "Expected May 2028",
};

const pr = (repo: string, n: number) => `[${repo.split("/")[1]} #${n}](https://github.com/${repo}/pull/${n})`;
const merged = (label: string, org: string) => `[${label}](https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Aplaylikeboy+org%3A${org})`;

/* ---------- open source ---------- */

// A title applicant tracking systems know, and what it really was.
const OSS = "Software Developer (Open Source Contributor)";

const OBA = {
  queries: `Cut one arrivals request from **426 SQL queries to 176** in the Go API server by caching repeated schedule lookups for the length of a request, and lowered the query limit that CI enforces (${pr("OneBusAway/maglev", 2237)}).`,
  dst: `Fixed trips matched to the wrong day on nights when the clocks change, with unit tests pinned to real dates in New York and Havana (${pr("OneBusAway/watchdog", 423)}).`,
  midnight: `Stopped false midnight arrivals at stops with no scheduled time, and the wrong delays that followed (${pr("OneBusAway/go-gtfs", 464)}).`,
  count: `Landed **${merged("67 merged pull requests", "OneBusAway")}** across six repositories: schedule parsing, live vehicle feeds, alerts and the rider app.`,
  rider: `Added the stops in between to each transit leg in the rider app (${pr("OneBusAway/wayfinder", 746)}), and made failed searches and route lists say so instead of showing nothing (${pr("OneBusAway/wayfinder", 730)}, ${pr("OneBusAway/wayfinder", 749)}).`,
  metrics: `Kept monitoring running when a config refresh contains one bad server address (${pr("OneBusAway/watchdog", 548)}), and retired stale Prometheus metrics when an agency is renamed (${pr("OneBusAway/watchdog", 503)}).`,
};
const oba = (...points: string[]): Job => ({ org: "OneBusAway", about: "real-time public transit software", title: OSS, tech: "Go, SvelteKit, SQL", place: "Remote", when: "Nov 2026 – Present", points });

const ORAS = {
  mirror: `Fixed registry mirrors being asked for the wrong path, which made pulls miss the mirror and fall back to the primary registry (${pr("oras-project/oras-go", 1861)}).`,
  rest: `Landed **${merged("10 merged pull requests", "oras-project")}**, backports included: mirror certificates, credential matching, symlink checks.`,
};
const oras = (...points: string[]): Job => ({ org: "ORAS", about: "container (OCI) registry library, a CNCF project", title: OSS, tech: "Go", place: "Remote", when: "Dec 2026 – Present", points });

const OTHER = {
  gemini: "Fixed cancellation in Google's Gemini CLI: stopping a turn now also stops its background request ([gemini-cli #20778](https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c)).",
  editor: `Kept bold, italics and links when an Editor.js block is converted to another type (${pr("codex-team/editor.js", 3049)}), and corrected input types in Preact (${pr("preactjs/preact", 5331)}).`,
  mofa: `Made a bad cron schedule log an error instead of crashing the scheduler in MoFA, a Rust agent framework (${pr("mofa-org/mofa", 1577)}).`,
  t3: `Stopped false “keybindings updated” messages on Windows in T3 Code (${pr("pingdotgg/t3code", 23775)}).`,
  kmesh: `In review at Kmesh, a Kubernetes service mesh in Go: a crash in the network plugin (${pr("kmesh-net/kmesh", 1989)}) and duplicate DNS refresh loops (${pr("kmesh-net/kmesh", 1987)}).`,
  total: "Total for 2026: **[153 merged pull requests](https://playlikeboy.github.io/open-source)** in other people's projects.",
};
const others = (org: string, tech: string, ...points: string[]): Job => ({ org, about: "and other projects", title: OSS, tech, place: "Remote", when: "Mar 2026 – Present", points });
const infra = (...points: string[]): Job => ({ ...others("Kmesh", "Go", ...points), when: "Oct 2026 – Present" });

/* ---------- campus ---------- */

const BIT = {
  build: "Led and built the web platform for a festival of about **5,000 participants**: site, registration, teams, points and admin.",
  qr: "Kept the entry gates working without mobile data: passes carry a signed QR code that the scanner checks by itself.",
  ops: "Ran it live through the festival, on call for organisers and gate volunteers.",
  users: "Took requirements from organisers, volunteers and college administration, and shipped to a fixed date.",
  cache: "Put a Redis cache in front of PostgreSQL for the busiest reads, such as registration and the leaderboard.",
};
const bitotsav = (...points: string[]): Job => ({ org: "Bitotsav", about: "annual festival of BIT Mesra", title: "Tech Lead (previously Web Team)", tech: "Next.js, PostgreSQL, Redis", place: "Ranchi, India", when: "2025 – 2026", points });

/* ---------- products ---------- */

const P = {
  campusloop: { name: "CampusLoop", tech: "Next.js, TypeScript, PostgreSQL, Redis, Cloudflare Workers", link: "campusloop.space", points: ["Built a social app for college students, live on web with an Android beta. A college email or GitHub Student Pack earns a verified tick; the directory covers **35,352 colleges** in 199 countries."] },
  sopkit: { name: "SopKit", tech: "Next.js, TypeScript, WebAssembly", link: "sopkit.github.io", points: ["Built 605+ file and text tools that run on the visitor's own device. **4.3M requests** and 213K visits in one 30-day window, with no application server to run."] },
  indexfast: { name: "IndexFast", tech: "TypeScript, Cloudflare Workers, Model Context Protocol (MCP)", link: "indexfast.co", points: ["Built a service that watches a sitemap and submits new pages to search engines. One core serves an MCP server for AI agents, a REST API and an npm CLI."] },
  ruxs: { name: "RUXs", tech: "Next.js, PostgreSQL, Cloudflare Workers", link: "ruxs.in", points: ["Built daily tiffin, water and milk orders for a neighbourhood. Vendors get a morning run sheet, and monthly bills come from a ledger that is only ever added to."] },
  scriptly: { name: "ScriptlyStore", tech: "Next.js, PostgreSQL, Razorpay", link: "scriptly.store", points: ["Built a code marketplace. The server recomputes every price, and a download unlocks only after the payment is verified."] },
  daksha: { name: "Daksha", tech: "TypeScript, React Native, Hono, LiveKit, RAG", link: "daksha.life", points: ["Built an assistant that answers questions about your own journal, voice notes and videos, and links to the entries it used. Web and Android, with voice calls."] },
  omniaudit: { name: "OmniAudit-GEO", tech: "Python, FastAPI, Streamlit", link: "github.com/playlikeboy/omniaudit", points: ["Built a tool that scores how visible a brand is to AI search engines and agents. Reached **Round 3** of the Adobe University Hackathon 2026, in a team of two."] },
  kishan: { name: "Kishan AI", tech: "Python, computer vision, Telegram Bot API", link: "github.com/playlikeboy/KishanAI", points: ["Built a Telegram bot that turns a farmer's crop photo into a diagnosis, with weather and market prices. **National Top 500** shortlist, AICTE Productization Fellowship 2025."] },
  dhwani: { name: "Dhwani", tech: "Next.js, TypeScript", link: "dhwanibitmesra.in", points: ["Took requirements from the college music society, a non-technical team, and delivered design and build before a fixed event date."] },
  cicd: { name: "playlikeboy.github.io", tech: "CI/CD, GitHub Actions, GitLab CI", link: "playlikeboy.github.io/status", points: ["Automated build, deploy with scoped permissions and a mirror to GitLab on every push. Scheduled checks on my live products publish their history."] },
  edge: { name: "MCP Pure", tech: "TypeScript, Hono, Bun, Cloudflare Workers", link: "mcppure.shraj.workers.dev", points: ["Built, deployed and operate an open-source registry of Model Context Protocol (MCP) servers."] },
} satisfies Record<string, Project>;

/* ---------- one version per role ---------- */

const AWARDS = {
  acm: "Joint Secretary, ACM Student Chapter, BIT Mesra (2026–27). Built its member platform ([acm-bitmesra #3](https://github.com/acm-bitmesra/acm-bitmesra.github.io/pull/3)).",
  adobe: "Adobe University Hackathon 2026: reached Round 3 in a team of two ([OmniAudit-GEO](https://github.com/playlikeboy/omniaudit)).",
  aicte: "AICTE Productization Fellowship 2025: national Top 500 shortlist ([Kishan AI](https://github.com/playlikeboy/KishanAI)).",
};
const OPEN = "open to internships and new-grad roles";

export const RESUMES: Record<Variant, ResumeSpec> = {
  general: {
    role: "Software Engineer",
    open: OPEN,
    experience: [
      oba(OBA.queries, OBA.dst, OBA.midnight, OBA.count),
      oras(ORAS.mirror, ORAS.rest),
      others("Google Gemini CLI, Editor.js, Preact", "TypeScript, JavaScript", OTHER.gemini, OTHER.editor, OTHER.total),
      bitotsav(BIT.build, BIT.qr, BIT.cache, BIT.ops),
    ],
    projects: [P.campusloop, P.sopkit, P.indexfast],
    skills: [
      ["Languages", "Go, TypeScript, JavaScript, Python, Rust, C++, SQL, Bash"],
      ["Backend", "Node.js, Hono, FastAPI, PostgreSQL, Redis, REST APIs, WebSockets"],
      ["Frontend", "React, Next.js, Svelte, Tailwind CSS, HTML, CSS"],
      ["Tools", "Git, Docker, Linux, CI/CD, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe, AWARDS.aicte],
  },
  sde: {
    role: "Software Development Engineer",
    open: OPEN,
    experience: [
      oba(OBA.queries, OBA.dst, OBA.midnight, OBA.count),
      oras(ORAS.mirror, ORAS.rest),
      others("Google Gemini CLI, MoFA", "TypeScript, Rust", OTHER.gemini, OTHER.mofa, OTHER.total),
      bitotsav(BIT.build, BIT.qr, BIT.cache, BIT.ops),
    ],
    projects: [P.campusloop, P.sopkit, P.indexfast],
    skills: [
      ["Languages", "C++, Go, TypeScript, JavaScript, Python, Rust, SQL"],
      ["Fundamentals", "Data structures and algorithms ([codolio.com/profile/sh20raj](https://codolio.com/profile/sh20raj)), operating systems, databases, computer networks, object-oriented programming (OOP)"],
      ["Backend", "Node.js, Hono, FastAPI, PostgreSQL, Redis, REST APIs, WebSockets"],
      ["Tools", "Git, Docker, Linux, CI/CD, GitHub Actions, React, Next.js"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe, AWARDS.aicte],
  },
  fde: {
    role: "Forward Deployed Engineer",
    open: OPEN,
    experience: [
      bitotsav(BIT.users, BIT.build, BIT.qr, BIT.cache, BIT.ops),
      oba(OBA.queries, OBA.dst, OBA.midnight, OBA.count),
      others("Google Gemini CLI, T3 Code, MoFA", "TypeScript, Rust", OTHER.gemini, OTHER.t3, OTHER.mofa, OTHER.total),
    ],
    projects: [P.kishan, P.dhwani, P.indexfast, P.ruxs],
    skills: [
      ["Languages", "TypeScript, Python, Go, SQL, Bash"],
      ["Backend", "Node.js, FastAPI, Next.js, PostgreSQL, Redis, REST APIs, WebSockets"],
      ["AI", "OpenAI, Claude and Gemini APIs, retrieval-augmented generation (RAG), vector search, Model Context Protocol (MCP)"],
      ["Tools", "Git, Docker, Linux, CI/CD, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe],
  },
  devops: {
    role: "DevOps / Platform Engineer",
    open: OPEN,
    experience: [
      oras(ORAS.mirror, ORAS.rest),
      oba(OBA.queries, OBA.metrics, OBA.count),
      infra(OTHER.kmesh, OTHER.total),
      bitotsav(BIT.ops, BIT.build, BIT.qr, BIT.cache),
    ],
    projects: [P.cicd, P.edge, P.sopkit, P.indexfast],
    skills: [
      ["Infrastructure", "Linux, Docker, CI/CD, GitHub Actions, GitLab CI, Cloudflare Workers"],
      ["Languages", "Go, Bash, TypeScript, Python, SQL"],
      ["Data and monitoring", "PostgreSQL, Redis, Prometheus"],
      ["Contributed to", "ORAS (OCI registries), OneBusAway, Kmesh and Jaeger (bug reports and open fixes)"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe],
  },
  ai: {
    role: "AI Engineer",
    open: OPEN,
    experience: [
      others("Google Gemini CLI, T3 Code, MoFA", "TypeScript, Rust", OTHER.gemini, OTHER.t3, OTHER.mofa, OTHER.total),
      oba(OBA.queries, OBA.dst, OBA.midnight, OBA.count),
      bitotsav(BIT.build, BIT.qr, BIT.ops),
    ],
    projects: [P.daksha, P.indexfast, P.omniaudit, P.kishan, P.edge],
    skills: [
      ["AI", "OpenAI, Claude and Gemini APIs, large language models (LLM), AI agents, retrieval-augmented generation (RAG), embeddings, vector search, Model Context Protocol (MCP)"],
      ["Languages", "Python, TypeScript, Go, Rust, SQL"],
      ["Backend", "FastAPI, Node.js, Hono, PostgreSQL, Redis, REST APIs, WebSockets"],
      ["Tools", "Git, Docker, Linux, CI/CD, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm],
  },
  fullstack: {
    role: "Full-Stack Engineer",
    open: OPEN,
    experience: [
      oba(OBA.queries, OBA.rider, OBA.count),
      others("Editor.js, Preact, Google Gemini CLI", "TypeScript, JavaScript", OTHER.editor, OTHER.gemini, OTHER.total),
      bitotsav(BIT.build, BIT.qr, BIT.cache, BIT.ops),
    ],
    projects: [P.campusloop, P.scriptly, P.sopkit, P.ruxs, P.daksha],
    skills: [
      ["Frontend", "React, Next.js, Svelte, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, accessibility"],
      ["Backend", "Node.js, Hono, FastAPI, Go, PostgreSQL, Drizzle ORM, Redis, REST APIs, WebSockets"],
      ["Product", "Payments (Razorpay), authentication, SEO, end-to-end testing (Playwright)"],
      ["Tools", "Git, Docker, Linux, CI/CD, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe, AWARDS.aicte],
  },
  founding: {
    role: "Founding Engineer",
    open: "open to early roles at startups",
    experience: [
      bitotsav(BIT.users, BIT.build, BIT.qr, BIT.ops),
      oba(OBA.queries, OBA.dst, OBA.count),
      others("Google Gemini CLI, Editor.js, Preact", "TypeScript, JavaScript", OTHER.gemini, OTHER.editor, OTHER.total),
    ],
    projects: [P.campusloop, P.sopkit, P.indexfast, P.ruxs, P.scriptly],
    skills: [
      ["Languages", "TypeScript, Go, Python, SQL"],
      ["Product", "Next.js, React, Node.js, PostgreSQL, Redis, payments (Razorpay), SEO, analytics"],
      ["AI", "OpenAI, Claude and Gemini APIs, retrieval-augmented generation (RAG), Model Context Protocol (MCP)"],
      ["Tools", "Git, Docker, Linux, CI/CD, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe, AWARDS.aicte],
  },
};
