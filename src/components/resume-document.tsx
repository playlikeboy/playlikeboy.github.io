import type { CSSProperties, ReactNode } from "react";
import { DATA } from "@/data/resume";

// One-page resumes. /resume is the general version; /resume/{sde,fde,devops}
// reorder and re-weight the same facts for one role. Nothing here may appear
// in one variant that is not true in all of them. Each is printed to a PDF in
// public/ by scripts/resume-pdf.mjs.

// The site font is not used here: the page prints to an ATS-friendly PDF.
const SYSTEM_SANS = {
  "--font-prose": 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontVariantNumeric: "tabular-nums",
} as CSSProperties;

export type Variant = "general" | "sde" | "fde" | "devops" | "ai" | "fullstack" | "founding";

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="underline decoration-neutral-400 underline-offset-2">
      {children}
    </a>
  );
}

const PRS = {
  gemini: <A href="https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c">google-gemini/gemini-cli #20778</A>,
  mofa: (
    <>
      <A href="https://github.com/mofa-org/mofa/pull/1577">mofa-org/mofa #1577</A>,{" "}
      <A href="https://github.com/mofa-org/mofa/pull/1587">#1587</A>, <A href="https://github.com/mofa-org/mofa/pull/1594">#1594</A>
    </>
  ),
  preact: <A href="https://github.com/preactjs/preact/pull/5331">preactjs/preact #5331</A>,
  editorjs: <A href="https://github.com/codex-team/editor.js/pull/3040">codex-team/editor.js #3040</A>,
  t3code: <A href="https://github.com/pingdotgg/t3code/pull/23775">pingdotgg/t3code #23775</A>,
  kmesh: <A href="https://github.com/kmesh-net/kmesh/pulls?q=author%3Aplaylikeboy">kmesh-net/kmesh</A>,
  oras: <A href="https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Aplaylikeboy+org%3Aoras-project">oras-project</A>,
  jaeger: <A href="https://github.com/jaegertracing/jaeger/issues?q=author%3Aplaylikeboy">jaegertracing/jaeger</A>,
};

const OSS = {
  gemini: <>Merged: {PRS.gemini}, turn cancellation now reaches in-flight chat-compression requests (AbortSignal threaded through the execution layers).</>,
  mofa: <>Merged: {PRS.mofa} (Rust, cron-parsing panic fix), {PRS.t3code}, {PRS.preact} and {PRS.editorjs}; 153 external merged PRs in a year (67 in OneBusAway).</>,
  review: <>Cloud native: 10 merged Go PRs in {PRS.oras} (registry mirrors, credentials, tar extraction); in review at {PRS.kmesh} (CNI nil-pointer panic, DNS workqueue dedupe).</>,
  infra: <>In review: four Go fixes in the {PRS.kmesh} service-mesh dataplane: a nil-pointer panic in the CNI plugin, DNS refresh loops duplicated per xDS update, success judged by stderr instead of exit status, and a label check that disagreed with the daemon.</>,
  jaeger: <>Merged: 10 Go PRs in {PRS.oras} (registry mirrors, per-mirror certificates, credentials, tar extraction); filed four sampling and SPM metrics bugs in {PRS.jaeger}.</>,
  merged: <>Merged: {PRS.gemini} (TypeScript), {PRS.mofa} (Rust), {PRS.t3code}, {PRS.preact}, {PRS.editorjs}.</>,
};

const BITOTSAV = {
  build: "Led and built the tech platform for ~5,000 participants: website, registration, team workflows, points system, admin panel and internal tools.",
  qr: "Built signed-QR entry verification with a scanner that keeps working in no-network zones; Redis in front of PostgreSQL for hot paths.",
  ops: "Ran live operations through the festival: on call for organisers and gate volunteers, fixing data and flow problems as they came up.",
  y2025: "2025 (web team): built the festival site's frontend, improved its SEO, and created the first QR-based entry system used at the gates.",
  users: "Gathered requirements from organisers, volunteers and college administration, and shipped changes against a date that did not move.",
};

const FOUNDER = {
  indexfast: (
    <>
      <A href="https://indexfast.co">IndexFast</A>: agent-native search indexing. MCP server, REST API and npm CLI over one core; a
      Workers cron drains a throttle-aware queue to IndexNow and Bing.
    </>
  ),
  ruxs: (
    <>
      <A href="https://ruxs.in">RUXs</A>: tiffin and water-can subscriptions that replace vendors&apos; WhatsApp and paper ledgers.
      Also <A href="https://scriptly.store">ScriptlyStore</A>, a code marketplace.
    </>
  ),
};

const P = {
  sopkit: { name: "SopKit", stack: "Next.js, TypeScript, WebAssembly", link: "sopkit.github.io", points: ["605+ privacy-first browser tools that process files client-side, with no uploads and no server compute.", "4.3M+ requests and 213K+ visits in 30 days, built and operated solo."] },
  sopkitInfra: { name: "SopKit", stack: "Static export, GitHub Pages, WebAssembly", link: "sopkit.github.io", points: ["605+ tools served as static files with zero server compute; 4.3M+ requests and 213K+ visits in 30 days, operated solo."] },
  campusloop: { name: "CampusLoop", stack: "Next.js 16, Neon Postgres, Cloudflare Workers, Expo", link: "campusloop.space", points: ["Social app for college students with verified student badges: campus feeds, confessions, events, free courses & PYQs, chat, Web + Android beta."] },
  daksha: { name: "Daksha (formerly Debo)", stack: "TypeScript, React Native, Hono, Cloudflare, LiveKit", link: "daksha.life", points: ["Assistant that remembers your life (early version): journal by text, voice or video; answers with sources; voice calls; connected apps; Android app. Built solo."] },
  edgeInfra: { name: "MCP Pure and Solus", stack: "Cloudflare Workers, Hono, Neon Postgres, Drizzle, R2", link: "mcppure.shraj.workers.dev", points: ["Edge services I deploy and operate: an MCP server registry and a single-user private social network."] },
  portfolio: { name: "playlikeboy.github.io", stack: "GitHub Actions, GitHub Pages, GitLab CI", link: "playlikeboy.github.io/status", points: ["CI/CD that builds and deploys on push with scoped permissions, mirrors to GitLab, and runs scheduled uptime checks on my products with public history."] },
  kishanFde: { name: "Kishan AI", stack: "Python, computer vision, Telegram Bot API", link: "", points: ["Built for farmers where they already are (Telegram, not a new app): crop-disease diagnosis from photos, weather and mandi prices. AICTE Productization Fellowship 2025, national Top 500."] },
  omniaudit: { name: "OmniAudit-GEO", stack: "Python, FastAPI, Streamlit", link: "github.com/playlikeboy/omniaudit", points: ["Adobe University Hackathon 2026, Round 3 (team of two): audits a brand's visibility to AI search engines and agents and scores its readiness."] },
  dhwani: { name: "Dhwani, BIT Mesra music society", stack: "Next.js, TypeScript", link: "dhwanibitmesra.in", points: ["Delivered the society's site for a non-technical team against a fixed event date: requirements, design and build end to end."] },
};

type Project = (typeof P)[keyof typeof P];

interface Spec {
  headline: string;
  skills: [string, string][];
  bitotsav: string[];
  oss: ReactNode[];
  projects: Project[];
}

const SPECS: Record<Variant, Spec> = {
  ai: {
    headline: "AI Engineer · LLM apps, RAG and MCP servers in production · Merged upstream in gemini-cli and T3 Code",
    skills: [
      ["AI", "OpenAI / Claude / Gemini APIs, RAG, embeddings and vector search, Model Context Protocol, AI SDK, agents"],
      ["Languages", "TypeScript, Python, Rust, Go, SQL"],
      ["Backend", "Node.js, FastAPI, Hono, PostgreSQL, Redis, REST, WebSockets"],
      ["Deploy", "Cloudflare Workers, Docker, GitHub Actions, Linux"],
    ],
    bitotsav: [BITOTSAV.build, BITOTSAV.qr, BITOTSAV.ops],
    oss: [OSS.gemini, OSS.mofa, OSS.review],
    projects: [P.daksha, P.omniaudit, P.kishanFde],
  },
  fullstack: {
    headline: "Full-Stack / Product Engineer · ships and runs products end to end · Tech Lead, Bitotsav '26",
    skills: [
      ["Frontend", "React, Next.js, TypeScript, Tailwind CSS, WebAssembly, accessibility"],
      ["Backend", "Node.js, Hono, Express, FastAPI, PostgreSQL, Drizzle, Redis, REST, WebSockets"],
      ["Product", "Payments (Razorpay), auth, SEO, analytics, Playwright end-to-end tests"],
      ["Deploy", "Cloudflare Workers, Docker, GitHub Actions, Linux"],
    ],
    bitotsav: [BITOTSAV.build, BITOTSAV.qr, BITOTSAV.ops],
    oss: [OSS.gemini, OSS.mofa, OSS.review],
    projects: [P.campusloop, P.sopkit, P.dhwani],
  },
  founding: {
    headline: "Founding Engineer · founder and sole engineer of live products · Tech Lead, Bitotsav '26 (~5,000 participants)",
    skills: [
      ["Build", "TypeScript, Next.js, React, Node.js, Python, Go, SQL"],
      ["Data & infra", "PostgreSQL, Drizzle, Redis, Cloudflare Workers, Docker, GitHub Actions"],
      ["Product", "Payments (Razorpay), AI APIs and MCP, SEO, analytics, user interviews"],
    ],
    bitotsav: [BITOTSAV.users, BITOTSAV.build, BITOTSAV.ops],
    oss: [OSS.gemini, OSS.mofa],
    projects: [P.campusloop, P.sopkit, P.daksha],
  },
  general: {
    headline: "Software Engineer & Founder · Tech Lead, Bitotsav '26 · Merged upstream in gemini-cli, MoFA, Preact and Editor.js",
    skills: [
      ["Languages", "TypeScript, JavaScript, Go, Rust, C++, Python, SQL, Bash"],
      ["Backend", "Node.js, Express, Hono, FastAPI, PostgreSQL, Redis, REST, WebSockets"],
      ["Infrastructure", "Docker, CI/CD (GitHub Actions, GitLab CI), Cloudflare Workers, Linux"],
      ["Frontend", "React, Next.js, Tailwind CSS, WebAssembly"],
      ["AI", "OpenAI / Claude / Gemini APIs, RAG, vector search, Model Context Protocol"],
    ],
    bitotsav: [BITOTSAV.build, BITOTSAV.qr, BITOTSAV.ops],
    oss: [OSS.gemini, OSS.mofa, OSS.review],
    projects: [P.sopkit, P.campusloop, P.daksha],
  },
  sde: {
    headline: "Software Development Engineer · TypeScript, Go, C++ · Merged upstream in gemini-cli, MoFA, Preact and Editor.js",
    skills: [
      ["Languages", "TypeScript, JavaScript, C++, Go, Rust, Python, SQL"],
      ["CS fundamentals", "Data structures & algorithms (codolio.com/profile/sh20raj), operating systems, DBMS, computer networks, OOP"],
      ["Backend", "Node.js, Express, Hono, FastAPI, PostgreSQL, Redis, REST, WebSockets"],
      ["Frontend", "React, Next.js, Tailwind CSS, WebAssembly"],
      ["Tools", "Git, Docker, GitHub Actions, Jest, Linux"],
    ],
    bitotsav: [BITOTSAV.build, BITOTSAV.qr, BITOTSAV.ops],
    oss: [OSS.gemini, OSS.mofa, OSS.review],
    projects: [P.sopkit, P.campusloop, P.daksha],
  },
  fde: {
    headline: "Forward Deployed Engineer · builds in the user's environment · Tech lead, Bitotsav '26 (~5,000 participants)",
    skills: [
      ["Languages", "TypeScript, Python, Go, SQL, Bash"],
      ["Product & backend", "Next.js, Node.js, FastAPI, PostgreSQL, Redis, REST, WebSockets"],
      ["AI", "OpenAI / Claude / Gemini APIs, RAG, vector search, Model Context Protocol"],
      ["Deploy", "Cloudflare Workers, Docker, GitHub Actions, Linux"],
    ],
    bitotsav: [BITOTSAV.users, BITOTSAV.build, BITOTSAV.qr, BITOTSAV.ops],
    oss: [OSS.gemini, OSS.mofa],
    projects: [P.kishanFde, P.dhwani, P.sopkit],
  },
  devops: {
    headline: "DevOps / Platform Engineer · Go, Linux, Docker, CI/CD · Fixes in ORAS (OCI registries) and Kmesh (service mesh)",
    skills: [
      ["Infrastructure", "Linux, Docker, CI/CD (GitHub Actions, GitLab CI), Cloudflare Workers, GitHub Pages"],
      ["Languages", "Go, Bash, TypeScript, Python, Rust, SQL"],
      ["Data & runtime", "PostgreSQL, Redis, Node.js, Hono"],
      ["Cloud native", "ORAS / OCI registries, Kmesh / Istio ambient, Jaeger (contributions and bug reports)"],
    ],
    bitotsav: [BITOTSAV.ops, BITOTSAV.qr, BITOTSAV.build],
    oss: [OSS.infra, OSS.jaeger, OSS.merged],
    projects: [P.portfolio, P.edgeInfra, P.sopkitInfra],
  },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4">
      <h2 className="font-sans text-[11px] font-bold uppercase tracking-normal border-b border-neutral-300 pb-0.5 mb-1.5">{title}</h2>
      {children}
    </section>
  );
}

export function ResumeDocument({ variant }: { variant: Variant }) {
  const spec = SPECS[variant];
  return (
    <article style={SYSTEM_SANS} className="font-sans bg-white text-[12.5px] leading-[1.42] text-neutral-900 print:text-black print:text-[11.5px] print:leading-[1.42] [&_h1]:font-sans [&_h1]:tracking-tight">
      <div className="text-center">
        <h1 className="text-2xl font-bold">{DATA.name}</h1>
        <p className="mt-0.5 font-semibold">{spec.headline}</p>
        <p className="mt-0.5">
          Ranchi, India · <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a> ·{" "}
          <a href={DATA.url}>playlikeboy.github.io</a> · <a href="https://github.com/playlikeboy">github.com/playlikeboy</a> ·{" "}
          <a href="https://linkedin.com/in/sh20raj">linkedin.com/in/sh20raj</a>
        </p>
      </div>

      <Section title="Education">
        <div className="flex justify-between gap-4">
          <p>
            <strong>Birla Institute of Technology, Mesra</strong> — B.Tech, Computer Science &amp; Engineering
          </p>
          <p className="shrink-0">Expected May 2028</p>
        </div>
        {(variant === "fde" || variant === "devops") && (
          <p>
            Coursework: Data Structures &amp; Algorithms, Operating Systems, Database Management Systems, Computer Networks,
            Object-Oriented Programming, Software Engineering.
          </p>
        )}
      </Section>

      <Section title="Skills">
        {spec.skills.map(([label, value]) => (
          <p key={label}>
            <strong>{label}:</strong> {value}
          </p>
        ))}
      </Section>

      <Section title="Experience">
        <div className="mb-1.5 break-inside-avoid">
          <div className="flex justify-between gap-4">
            <p>
              <strong>Bitotsav — BIT Mesra annual festival</strong> — Tech Lead &apos;26 · Web team &apos;25
            </p>
            <p className="shrink-0">2025 – 2026</p>
          </div>
          <ul className="list-disc pl-4">
            {spec.bitotsav.map((point) => (
              <li key={point}>{point}</li>
            ))}
            <li>{BITOTSAV.y2025}</li>
          </ul>
        </div>
        <div className="mb-1.5 break-inside-avoid">
          <div className="flex justify-between gap-4">
            <p>
              <strong>Independent products</strong> — Founder &amp; sole engineer
            </p>
            <p className="shrink-0">2025 – Present</p>
          </div>
          <ul className="list-disc pl-4">
            <li>{FOUNDER.indexfast}</li>
            <li>{FOUNDER.ruxs}</li>
          </ul>
        </div>
        <div className="mb-1.5 break-inside-avoid">
          <div className="flex justify-between gap-4">
            <p>
              <strong>ACM BIT Mesra (student chapter)</strong> — Joint Secretary
            </p>
            <p className="shrink-0">2026 – 2027</p>
          </div>
          <ul className="list-disc pl-4">
            <li>
              Built the chapter&apos;s student developer platform with verified identities and rankings (
              <A href="https://github.com/acm-bitmesra/acm-bitmesra.github.io/pull/3">acm-bitmesra.github.io #3</A>, merged).
            </li>
          </ul>
        </div>
        <div className="mb-1.5 break-inside-avoid">
          <div className="flex justify-between gap-4">
            <p>
              <strong>Open source</strong> — Contributor
            </p>
            <p className="shrink-0">2022 – Present</p>
          </div>
          <ul className="list-disc pl-4">
            {spec.oss.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Projects">
        {spec.projects.map((item) => (
          <div key={item.name} className="mb-1.5 break-inside-avoid">
            <div className="flex justify-between gap-4">
              <p>
                <strong>{item.name}</strong> — <em>{item.stack}</em>
              </p>
              {item.link && (
                <a href={`https://${item.link}`} className="shrink-0">
                  {item.link}
                </a>
              )}
            </div>
            <ul className="list-disc pl-4">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Honors">
        <ul className="list-disc pl-4">
          <li>AICTE Productization Fellowship 2025 — shortlisted in the national Top 500 (Kishan AI).</li>
          <li>
            Adobe University Hackathon 2026 — reached Round 3 with OmniAudit-GEO, an AI-search visibility auditor (team of two;{" "}
            <A href="https://omniaudit.streamlit.app/">live demo</A>).
          </li>
          <li>Apify hackathon prize ($100) for a production web-scraping actor · technical writing on Dev.to, 45K+ followers.</li>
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
