import Link from "next/link";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { Ext, Page, PageHead, SectionHeading, State } from "@/components/sign";
import { stage } from "@/data/stage";
import { Logo } from "@/components/logos";
import { NightDrive } from "@/components/road/night-drive";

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
  "Google Gemini CLI (PR #20778)": "Merged fix in Google's AI command line: cancelling now also stops the request running in the background.",
  "Bitotsav '26 Tech Platform": "The platform behind a college festival of about 5,000 people, with QR entry that works without mobile data.",
  "Tomato Player": "Open-source video player split into 25 npm packages: a small core, with every skin, plugin and streaming provider optional.",
  SopPlayer: "A video player for any web page, with no dependencies, served from jsDelivr.",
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

function Row({ p }: { p: Project }) {
  const study = caseStudyHref(p);
  const state = stateFor(p);
  const external = p.links?.filter((l) => l.type !== "Case Study" && !l.href.startsWith("/")).slice(0, 3) ?? [];
  return (
    <li className="border-b border-border py-6">
      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {p.title === "Tomato Player" && <span data-motion="" className="w-11 shrink-0"><Logo name="tomato-player" /></span>}
          <h3 className="text-xl">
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
  const onTheRoad = new Set(stage.map(({ v }) => v.study));
  const others = projects.filter((p) => !onTheRoad.has(caseStudyHref(p) ?? ""));
  const withStudy = others.filter((p) => caseStudyHref(p));
  const rest = others.filter((p) => !caseStudyHref(p));
  return (
    <>
      <Page>
        <PageHead
          sign="works"
          title="Eight products, one road"
          fields={[
            ["Not in a hurry?", "Scroll. The bike rides past each product, live on its own screen."],
            ["In a hurry?", <>Pick a logo, or go to <a key="l" href="#more" className="a-link">the other {others.length} projects</a>.</>],
          ]}
        >
          <p>
            I founded these, built them and keep them running. Every number can be checked on the{" "}
            <Link href="/proof" className="a-link">proof page</Link>.
          </p>
          <ul className="drive-index" data-motion="">
            {stage.map(({ id, v }) => (
              <li key={id}><a href={`#${id}`}><Logo name={id} /><span>{v.name.split(":")[0]}</span></a></li>
            ))}
          </ul>
        </PageHead>
      </Page>

      <NightDrive items={stage} />

      <Page>
        <SectionHeading id="more" aside={<Link href="/open-source" className="a-link">All open source</Link>}>For other people</SectionHeading>
        <ul className="border-t-2 border-foreground">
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
    </>
  );
}
