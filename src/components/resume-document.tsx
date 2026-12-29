import type { CSSProperties, ReactNode } from "react";
import { Carlito } from "next/font/google";
import { DATA } from "@/data/resume";

// One-page resumes. /resume is the general version; /resume/<role> reorders and
// re-weights the same facts for one role. Nothing here may appear in one variant
// that is not true in all of them, and every number needs a row in
// src/data/claims.ts. Each is printed to a PDF in public/ by scripts/resume-pdf.mjs.
//
// Rules that keep it readable in ten seconds:
// - the headline says the role and that I'm available, on one line
// - work other people reviewed comes first, with the result before the method
// - a bullet is at most two printed lines

// An embedded font, so the PDF looks the same wherever it was printed. It has to be
// a static one: Chrome writes variable fonts into a PDF as Type 3 outlines, which
// look rough and which some résumé parsers can't read.
const resumeFont = Carlito({ weight: ["400", "700"], subsets: ["latin"], display: "swap", preload: false });

const PAGE = {
  "--font-prose": resumeFont.style.fontFamily,
  fontVariantNumeric: "lining-nums",
  // Ligatures can come out of a PDF as one odd character, which breaks keyword search.
  fontVariantLigatures: "none",
  textRendering: "geometricPrecision",
  textWrap: "pretty",
} as CSSProperties;

export type Variant = "general" | "sde" | "fde" | "devops" | "ai" | "fullstack" | "founding";

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="whitespace-nowrap underline decoration-neutral-400 underline-offset-2">
      {children}
    </a>
  );
}

const pr = (repo: string, n: number) => <A href={`https://github.com/${repo}/pull/${n}`}>{`${repo.split("/")[1]} #${n}`}</A>;

interface Entry {
  name: string;
  role: string;
  when?: string;
  link?: string;
  points: ReactNode[];
}

/* ---------- open source ---------- */

const OBA = {
  queries: <>Cut one arrivals request from 426 SQL queries to 176 in the Go API server by caching repeated schedule lookups for the length of a request, and lowered the query limit that CI enforces ({pr("OneBusAway/maglev", 2237)}).</>,
  dst: <>Fixed trips matched to the wrong day on nights when the clocks change, with tests pinned to real dates in New York and Havana ({pr("OneBusAway/watchdog", 423)}).</>,
  midnight: <>Stopped false midnight arrivals at stops with no scheduled time, and the wrong delays that followed ({pr("OneBusAway/go-gtfs", 464)}).</>,
  count: <><A href="https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Aplaylikeboy+org%3AOneBusAway">67 pull requests merged</A> across six repositories: schedule parsing, live vehicle feeds, alerts, rider app.</>,
  rider: <>Rider app: added the stops in between to each transit leg ({pr("OneBusAway/wayfinder", 746)}), and made failed searches and route lists say so instead of showing nothing ({pr("OneBusAway/wayfinder", 730)}, {pr("OneBusAway/wayfinder", 749)}).</>,
  metrics: <>One bad server address in a config refresh no longer stops monitoring for every server ({pr("OneBusAway/watchdog", 548)}); renamed agencies no longer leave stale Prometheus series behind ({pr("OneBusAway/watchdog", 503)}).</>,
};

const oba = (...points: ReactNode[]): Entry => ({
  name: "OneBusAway",
  role: "open-source contributor, real-time public transit (Go, SvelteKit)",
  when: "Nov 2026 – Present",
  points,
});

const ORAS = {
  mirror: <>Fixed registry mirrors being asked for the wrong path, which made pulls miss the mirror and fall back to the primary registry ({pr("oras-project/oras-go", 1861)}).</>,
  rest: <><A href="https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Aplaylikeboy+org%3Aoras-project">10 pull requests merged</A>, backports included: mirror certificates, credential matching, symlink checks on extraction.</>,
};

const oras = (...points: ReactNode[]): Entry => ({
  name: "ORAS (CNCF)",
  role: "open-source contributor, container registry library (Go)",
  when: "Dec 2026 – Present",
  points,
});

const OTHER = {
  gemini: <>Google Gemini CLI: cancelling a turn now also stops its background model request (<A href="https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c">gemini-cli #20778</A>).</>,
  editor: <>Editor.js: bold, italics and links survive when a block is converted to another type ({pr("codex-team/editor.js", 3049)}). Preact: corrected input types ({pr("preactjs/preact", 5331)}).</>,
  mofa: <>MoFA agent framework: a bad cron schedule is logged instead of crashing the scheduler ({pr("mofa-org/mofa", 1577)}, Rust).</>,
  t3: <>T3 Code: stopped false &ldquo;keybindings updated&rdquo; messages on Windows ({pr("pingdotgg/t3code", 23775)}).</>,
  kmesh: <>In review at Kmesh, a service mesh in Go: a crash in the network plugin ({pr("kmesh-net/kmesh", 1989)}) and duplicate DNS refresh loops ({pr("kmesh-net/kmesh", 1987)}).</>,
  total: <><A href="https://playlikeboy.github.io/open-source">153 pull requests merged</A> into other people&apos;s projects in 2026.</>,
};

const others = (...points: ReactNode[]): Entry => ({
  name: "Other open source",
  role: "contributor",
  when: "2026 – Present",
  points,
});

/* ---------- campus ---------- */

const BIT = {
  build: "Led and built the platform for a festival of about 5,000 participants: site, registration, teams, points and admin.",
  qr: "Kept the entry gates working without mobile data: passes carry a signed QR code that the scanner checks by itself.",
  ops: "Ran it live through the festival, on call for organisers and gate volunteers.",
  users: "Took requirements from organisers, volunteers and college administration, and shipped to a fixed date.",
  cache: "Put Redis in front of PostgreSQL for the busiest reads, such as registration and the leaderboard.",
  y2025: "In 2025, on the web team, built the site's frontend and the first QR entry system used at the gates.",
};

const bitotsav = (...points: ReactNode[]): Entry => ({
  name: "Bitotsav, BIT Mesra's annual festival",
  role: "Tech Lead 2026, web team 2025",
  when: "2025 – 2026",
  points,
});

/* ---------- products ---------- */

const P = {
  campusloop: { name: "CampusLoop", role: "Next.js, PostgreSQL, Redis, Cloudflare Workers", link: "campusloop.space", points: ["Social app for college students, live on web with an Android beta. A college email or GitHub Student Pack earns a verified tick; the directory covers 35,352 colleges in 199 countries."] },
  sopkit: { name: "SopKit", role: "Next.js, TypeScript, WebAssembly", link: "sopkit.github.io", points: ["605+ file and text tools that run on the visitor's own device. 4.3M requests and 213K visits in one 30-day window, with no application server to run."] },
  indexfast: { name: "IndexFast", role: "TypeScript, Cloudflare Workers, MCP", link: "indexfast.co", points: ["Watches a sitemap and submits new pages to search engines. The same core serves an MCP server for AI agents, a REST API and an npm CLI."] },
  ruxs: { name: "RUXs", role: "Next.js, PostgreSQL, Cloudflare Workers", link: "ruxs.in", points: ["Daily tiffin, water and milk orders for a neighbourhood. Vendors get a morning run sheet, and monthly bills come from a ledger that is only ever added to."] },
  scriptly: { name: "ScriptlyStore", role: "Next.js, PostgreSQL, Razorpay", link: "scriptly.store", points: ["Code marketplace. The server recomputes every price, and a download unlocks only after the payment is verified."] },
  daksha: { name: "Daksha", role: "TypeScript, React Native, Hono, LiveKit, RAG", link: "daksha.life", points: ["Assistant that answers questions about your own journal, voice notes and videos, and links to the entries it used. Web and Android, with voice calls."] },
  omniaudit: { name: "OmniAudit-GEO", role: "Python, FastAPI, Streamlit", link: "github.com/playlikeboy/omniaudit", points: ["Scores how visible a brand is to AI search engines and agents. Reached Round 3 of the Adobe University Hackathon 2026, in a team of two."] },
  kishan: { name: "Kishan AI", role: "Python, computer vision, Telegram Bot API", link: "github.com/playlikeboy/KishanAI", points: ["Farmers send a crop photo on Telegram and get a diagnosis, weather and market prices. National Top 500 shortlist, AICTE Productization Fellowship 2025."] },
  dhwani: { name: "Dhwani", role: "Next.js, TypeScript", link: "dhwanibitmesra.in", points: ["Website for the college music society: took requirements from a non-technical team and delivered design and build before a fixed event date."] },
  cicd: { name: "playlikeboy.github.io", role: "GitHub Actions, GitLab CI, GitHub Pages", link: "playlikeboy.github.io/status", points: ["Every push builds, deploys with scoped permissions and mirrors to GitLab. Scheduled checks on my live products publish their history."] },
  edge: { name: "MCP Pure and Solus", role: "Hono, PostgreSQL, Drizzle, R2", link: "mcppure.shraj.workers.dev", points: ["Two services I deploy and operate on Cloudflare Workers: a registry of MCP servers and a private single-user social network."] },
} satisfies Record<string, Entry>;

/* ---------- one spec per role ---------- */

interface Spec {
  role: string;
  open?: string;
  experience: Entry[];
  projects: Entry[];
  skills: [string, string][];
  awards: ReactNode[];
}

const AWARDS = {
  acm: <>Joint Secretary, ACM student chapter, BIT Mesra (2026–27). Built its member platform (<A href="https://github.com/acm-bitmesra/acm-bitmesra.github.io/pull/3">pull request</A>).</>,
  adobe: <>Adobe University Hackathon 2026: Round 3, team of two (<A href="https://github.com/playlikeboy/omniaudit">OmniAudit-GEO</A>).</>,
  aicte: <>AICTE Productization Fellowship 2025: national Top 500 shortlist (<A href="https://github.com/playlikeboy/KishanAI">Kishan AI</A>).</>,
};

const SPECS: Record<Variant, Spec> = {
  general: {
    role: "Software Engineer",
    experience: [
      oba(OBA.queries, OBA.dst, OBA.midnight, OBA.count),
      oras(ORAS.mirror, ORAS.rest),
      others(OTHER.gemini, OTHER.editor, OTHER.total),
      bitotsav(BIT.build, BIT.qr, BIT.ops),
    ],
    projects: [P.campusloop, P.sopkit, P.indexfast],
    skills: [
      ["Languages", "Go, TypeScript, JavaScript, Python, Rust, C++, SQL, Bash"],
      ["Backend", "Node.js, Hono, FastAPI, PostgreSQL, Redis, REST APIs, WebSockets"],
      ["Frontend", "React, Next.js, Svelte, Tailwind CSS"],
      ["Tools", "Git, Docker, Linux, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe, AWARDS.aicte],
  },
  sde: {
    role: "Software Development Engineer",
    experience: [
      oba(OBA.queries, OBA.dst, OBA.midnight, OBA.count),
      oras(ORAS.mirror, ORAS.rest),
      others(OTHER.gemini, OTHER.mofa, OTHER.total),
      bitotsav(BIT.build, BIT.qr),
    ],
    projects: [P.campusloop, P.sopkit, P.indexfast],
    skills: [
      ["Languages", "C++, Go, TypeScript, JavaScript, Python, Rust, SQL"],
      ["Fundamentals", "Data structures and algorithms (codolio.com/profile/sh20raj), operating systems, databases, networks, OOP"],
      ["Backend", "Node.js, Hono, FastAPI, PostgreSQL, Redis, REST APIs, WebSockets"],
      ["Tools", "Git, Docker, Linux, GitHub Actions, React, Next.js"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe, AWARDS.aicte],
  },
  fde: {
    role: "Forward Deployed Engineer",
    experience: [
      bitotsav(BIT.users, BIT.build, BIT.qr, BIT.ops),
      oba(OBA.queries, OBA.dst, OBA.count),
      others(OTHER.gemini, OTHER.total),
    ],
    projects: [P.kishan, P.dhwani, P.indexfast, P.ruxs],
    skills: [
      ["Languages", "TypeScript, Python, Go, SQL, Bash"],
      ["Backend", "Node.js, FastAPI, Next.js, PostgreSQL, Redis, REST APIs, WebSockets"],
      ["AI", "OpenAI, Claude and Gemini APIs, RAG, vector search, Model Context Protocol (MCP)"],
      ["Tools", "Docker, Linux, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe],
  },
  devops: {
    role: "DevOps / Platform Engineer",
    experience: [
      oras(ORAS.mirror, ORAS.rest),
      oba(OBA.queries, OBA.metrics, OBA.count),
      others(OTHER.kmesh, OTHER.total),
      bitotsav(BIT.ops, BIT.qr, BIT.cache),
    ],
    projects: [P.cicd, P.edge, P.sopkit],
    skills: [
      ["Infrastructure", "Linux, Docker, GitHub Actions, GitLab CI, Cloudflare Workers"],
      ["Languages", "Go, Bash, TypeScript, Python, SQL"],
      ["Data", "PostgreSQL, Redis, Prometheus metrics"],
      ["Contributed to", "ORAS (OCI registries), OneBusAway, Kmesh and Jaeger (bug reports and open fixes)"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe],
  },
  ai: {
    role: "AI Engineer",
    experience: [
      { ...others(OTHER.gemini, OTHER.t3, OTHER.mofa, OTHER.total), name: "Open source", role: "contributor to AI tools and other projects" },
      oba(OBA.queries, OBA.dst, OBA.count),
      bitotsav(BIT.build, BIT.qr),
    ],
    projects: [P.daksha, P.indexfast, P.omniaudit, P.kishan],
    skills: [
      ["AI", "OpenAI, Claude and Gemini APIs, RAG, embeddings, vector search, Model Context Protocol (MCP), agents"],
      ["Languages", "Python, TypeScript, Go, Rust, SQL"],
      ["Backend", "FastAPI, Node.js, Hono, PostgreSQL, Redis, REST APIs, WebSockets"],
      ["Tools", "Git, Docker, Linux, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm],
  },
  fullstack: {
    role: "Full-Stack Engineer",
    experience: [
      oba(OBA.queries, OBA.rider, OBA.count),
      others(OTHER.editor, OTHER.gemini, OTHER.total),
      bitotsav(BIT.build, BIT.qr, BIT.cache),
    ],
    projects: [P.campusloop, P.scriptly, P.sopkit],
    skills: [
      ["Frontend", "React, Next.js, Svelte, TypeScript, Tailwind CSS, accessibility"],
      ["Backend", "Node.js, Hono, FastAPI, Go, PostgreSQL, Drizzle, Redis, REST APIs, WebSockets"],
      ["Product", "Payments (Razorpay), authentication, SEO, Playwright end-to-end tests"],
      ["Tools", "Git, Docker, Linux, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe, AWARDS.aicte],
  },
  founding: {
    role: "Founding Engineer",
    open: "early roles at startups",
    experience: [
      bitotsav(BIT.users, BIT.build, BIT.qr, BIT.ops),
      oba(OBA.queries, OBA.count),
      others(OTHER.gemini, OTHER.total),
    ],
    projects: [P.campusloop, P.sopkit, P.indexfast, P.ruxs],
    skills: [
      ["Languages", "TypeScript, Go, Python, SQL"],
      ["Product", "Next.js, React, Node.js, PostgreSQL, Redis, payments (Razorpay), SEO, analytics"],
      ["AI", "OpenAI, Claude and Gemini APIs, RAG, Model Context Protocol (MCP)"],
      ["Tools", "Docker, Linux, GitHub Actions, Cloudflare Workers"],
    ],
    awards: [AWARDS.acm, AWARDS.adobe],
  },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-3">
      <h2 className="mb-1 border-b border-neutral-400 font-sans text-[1.06em] font-bold leading-snug tracking-normal">{title}</h2>
      {children}
    </section>
  );
}

function Item({ entry }: { entry: Entry }) {
  return (
    <div className="mb-1.5 break-inside-avoid">
      <div className="flex justify-between gap-4">
        <p>
          <strong>{`${entry.name},`}</strong> {entry.role}
        </p>
        {entry.when && <p className="shrink-0">{entry.when}</p>}
        {entry.link && (
          <a href={`https://${entry.link}`} className="shrink-0">
            {entry.link}
          </a>
        )}
      </div>
      <ul className="list-disc pl-4">
        {entry.points.map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

export function ResumeDocument({ variant }: { variant: Variant }) {
  const spec = SPECS[variant];
  return (
    <article
      style={PAGE}
      className="bg-white font-sans text-[15px] leading-[1.34] text-neutral-900 print:text-[14.3px] print:leading-[1.27] print:text-black [&_h1]:font-sans [&_h1]:tracking-tight"
    >
      <h1 className="text-[2em] font-bold leading-tight">{DATA.name}</h1>
      <div className="flex justify-between gap-4">
        <p className="text-[1.1em] font-semibold">{spec.role}, open to {spec.open ?? "internships and new-grad roles"}</p>
        <p className="shrink-0">Ranchi, India</p>
      </div>
      <p>
        {/* Filled in only for private copies: see scripts/resume-pdf.mjs. */}
        <span data-private="phone" hidden />
        <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a> · <a href={DATA.url}>playlikeboy.github.io</a> ·{" "}
        <a href="https://github.com/playlikeboy">github.com/playlikeboy</a> ·{" "}
        <a href="https://linkedin.com/in/sh20raj">linkedin.com/in/sh20raj</a>
      </p>

      <Section title="Education">
        <div className="flex justify-between gap-4">
          <p>
            <strong>Birla Institute of Technology, Mesra</strong>, B.Tech in Computer Science and Engineering
          </p>
          <p className="shrink-0">
            <span data-private="cgpa" hidden />
            Graduating May 2028
          </p>
        </div>
      </Section>

      <Section title="Experience">
        {spec.experience.map((entry) => (
          <Item key={entry.name} entry={entry} />
        ))}
      </Section>

      <Section title="Projects">
        {spec.projects.map((entry) => (
          <Item key={entry.name} entry={entry} />
        ))}
      </Section>

      <Section title="Skills">
        {spec.skills.map(([label, value]) => (
          <p key={label}>
            <strong>{label}:</strong> {value}
          </p>
        ))}
      </Section>

      <Section title="Leadership and awards">
        <ul className="list-disc pl-4">
          {spec.awards.map((award, i) => (
            <li key={i}>{award}</li>
          ))}
        </ul>
      </Section>
    </article>
  );
}

export const VARIANTS: { slug: Exclude<Variant, "general">; title: string; pdf: string }[] = [
  { slug: "sde", title: "Software Development Engineer", pdf: "/resume-sde.pdf" },
  { slug: "fde", title: "Forward Deployed Engineer", pdf: "/resume-fde.pdf" },
  { slug: "devops", title: "DevOps / Platform Engineer", pdf: "/resume-devops.pdf" },
  { slug: "ai", title: "AI Engineer", pdf: "/resume-ai.pdf" },
  { slug: "fullstack", title: "Full-Stack / Product Engineer", pdf: "/resume-fullstack.pdf" },
  { slug: "founding", title: "Founding Engineer", pdf: "/resume-founding.pdf" },
];
