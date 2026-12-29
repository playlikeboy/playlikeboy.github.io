import Link from "next/link";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { Ext, Page, PageHead, SectionHeading, Shot, State } from "@/components/sign";
import { shots } from "@/data/shots";
import { Logo, isLogo } from "@/components/logos";

const description =
  "Systems Shaswat Raj built and runs: CampusLoop, RUXs, SketchFlow, Daksha (formerly Debo), RAJ, Bitotsav '26, SopKit, IndexFast and ScriptlyStore, each with links to the code and the live product.";

export const metadata: Metadata = {
  title: { absolute: `Projects — ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/projects` },
  openGraph: {
    title: `Projects — ${DATA.name}`,
    description,
    url: `${DATA.url}/projects`,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: `Projects — ${DATA.name}`, description, creator: "@SH20RAJ" },
};

type Link_ = { type: string; href: string };
type Project = { title: string; href: string; dates: string; description: string; links?: Link_[] };

// One-line descriptions, worded the way the sources report them (see src/data/claims.ts).
const ONE_LINE: Record<string, string> = {
  "Google Gemini CLI (PR #20778)": "Merged fix: cancelling a turn now also cancels the in-flight chat-compression request.",
  "SopKit (formerly 30tools)": "605+ browser tools that run on the visitor's device; 4.3M requests and 213K visits in 30 days.",
  "Bitotsav '26 Tech Platform": "Festival platform for ~5,000 participants, with QR entry that works without network.",
  CampusLoop: "Social network for college students, with a verified tick for real ones: campus feed, confessions, events, free courses, past papers and chat (Web + Android beta).",
  "Daksha (formerly Debo)": "A friendly assistant that remembers your life: journal by writing, voice or video, and get answers with sources. Early version.",
  IndexFast: "Agent-native indexing: an MCP server, API and CLI that submit URLs through official engine channels.",
  RUXs: "Operating layer for neighbourhood tiffin, 20L water-can and recurring services: integer-paise append-only ledgers, IST cutoffs and monthly billing.",
  SketchFlow: "Excalidraw + BlockNote backed by your own GitHub repo via atomic Git Data Trees commits and 0ms IndexedDB drafts.",
  "RAJ — Calcutta 1940": "Open-world 3D crime story in 1940 Calcutta (36 missions, 15 districts) written from scratch in Three.js and playable in the browser.",
  ScriptlyStore: "Code marketplace where downloads unlock only after a verified Razorpay purchase.",
  "Tomato Player": "Open-source video player split into 25 npm packages: a small core, with every skin, plugin and streaming provider optional.",
  SopPlayer: "Zero-dependency HTML5 video player served from jsDelivr.",
};

const CASE_STUDIES = ["gemini-cli", "bitotsav-2026", "sopkit", "campusloop", "ruxs", "sketchflow", "daksha", "raj", "indexfast", "scriptly", "sopplayer"];

function firstSentence(text: string) {
  const m = text.match(/^.*?[.!?](\s|$)/);
  return (m ? m[0] : text).trim();
}

function stateFor(p: Project) {
  if (p.title.startsWith("Google Gemini CLI")) return "merged";
  if (p.links?.some((l) => l.type === "Website")) return "live";
  return null;
}

function caseStudyHref(p: Project) {
  const own = p.links?.find((l) => l.type === "Case Study")?.href ?? (p.href.startsWith("/projects/") ? p.href : null);
  return own && CASE_STUDIES.some((slug) => own.endsWith(slug)) ? own : null;
}

const SHOT_FOR: Record<string, keyof typeof shots> = {
  "/projects/campusloop": "campusloop",
  "/projects/ruxs": "ruxs",
  "/projects/sopkit": "sopkit",
  "/projects/indexfast": "indexfast",
  "/projects/scriptly": "scriptly",
  "/projects/sketchflow": "sketchflow",
  "/projects/daksha": "daksha",
  "/projects/raj": "raj",
};

function Row({ p }: { p: Project }) {
  const study = caseStudyHref(p);
  const state = stateFor(p);
  const shot = study ? SHOT_FOR[study] : undefined;
  const logo = p.title === "Tomato Player" ? "tomato-player" : isLogo(shot) ? shot : undefined;
  const external = p.links?.filter((l) => l.type !== "Case Study" && !l.href.startsWith("/")).slice(0, 3) ?? [];
  return (
    <li className={`border-b border-border py-6 ${shot ? "grid gap-x-10 gap-y-5 md:grid-cols-[20rem_minmax(0,1fr)] md:items-center" : ""}`}>
      {shot && study && (
        <Link href={study} aria-label={`${p.title} case study`} className="block">
          <Shot shot={shots[shot]} sizes="(min-width: 768px) 320px, 100vw" className="shot-edge" />
        </Link>
      )}
      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {logo && <span data-motion="" className="w-11 shrink-0"><Logo name={logo} /></span>}
          <h3 className={shot ? "text-2xl" : "text-xl"}>
            {study ? <Link href={study} className="decoration-2 underline-offset-4 hover:underline">{p.title}</Link> : p.title}
          </h3>
          {state && <State state={state} />}
          <span className="text-[0.9375rem] text-muted-foreground">{p.dates}</span>
        </div>
        <p className="mt-1.5 max-w-measure text-muted-foreground">{ONE_LINE[p.title] ?? firstSentence(p.description)}</p>
        {(study || external.length > 0) && (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
            {study && <Link href={study} className="a-link">Case study</Link>}
            {external.map((l) => (
              <Ext key={l.href} href={l.href}>{l.type === "Source" ? "Code" : l.type === "Website" ? l.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : l.type}</Ext>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

export default function ProjectsPage() {
  const projects = DATA.projects as unknown as Project[];
  const hasShot = (p: Project) => Number(SHOT_FOR[caseStudyHref(p) ?? ""] !== undefined);
  const withStudy = projects.filter((p) => caseStudyHref(p)).sort((a, b) => hasShot(b) - hasShot(a));
  const rest = projects.filter((p) => !caseStudyHref(p));
  return (
    <Page>
      <PageHead
        sign="works"
        title="Projects"
        fields={[
          ["With a case study", `${withStudy.length} of ${projects.length}`],
          ["In other people's code", <Link key="u" href="/open-source" className="a-link">Open source</Link>],
        ]}
      >
        <p>
          Products I built and run, then everything else. The numbers are the ones I can source; see{" "}
          <Link href="/proof" className="a-link">proof</Link>.
        </p>
      </PageHead>

      <h2 className="sr-only">Products and case studies</h2>
      <ul className="-mt-4">
        {withStudy.map((p) => (
          <Row key={p.title} p={p} />
        ))}
      </ul>

      <SectionHeading>Smaller and older projects</SectionHeading>
      <ul className="border-t-2 border-foreground">
        {rest.map((p) => (
          <Row key={p.title} p={p} />
        ))}
      </ul>

      <p className="mt-8">
        Older experiments are in{" "}
        <Ext href="https://github.com/playlikeboy-archive">playlikeboy-archive on GitHub</Ext>.
      </p>
    </Page>
  );
}
