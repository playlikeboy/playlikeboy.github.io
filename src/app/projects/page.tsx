import Link from "next/link";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { Ext, Page, PageHead, SectionHeading } from "@/components/sign";
import { FixDiagram, type DiagramName } from "@/components/fix-diagram";
import { stage } from "@/data/stage";
import { Logo } from "@/components/logos";
import { NightDrive } from "@/components/road/night-drive";

const description =
  "Eight products Shaswat Raj founded, built and runs alone: CampusLoop, RUXs, SopKit, IndexFast, Daksha, SketchFlow, ScriptlyStore and RAJ. Ride past each one, live on its own screen.";

export const metadata: Metadata = {
  title: { absolute: `Projects | ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/projects` },
  openGraph: {
    title: `Projects | ${DATA.name}`,
    description,
    url: `${DATA.url}/projects`,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: `Projects | ${DATA.name}`, description, creator: "@SH20RAJ" },
};

const WITH_OTHERS: { title: string; when: string; body: string; study: string; diagram: DiagramName }[] = [
  { title: "Bitotsav ’26", when: "2025 to 2026, Tech Lead", body: "I led the platform for a college festival of about 5,000 people. Its entry gates kept working without mobile data.", study: "/projects/bitotsav-2026", diagram: "gate" },
  { title: "Gemini CLI", when: "March 2026, merged by Google", body: "Cancelling an answer left a second request running in the background. Now it stops both.", study: "/projects/gemini-cli", diagram: "cancel" },
];

const SMALLER: { title: string; when: string; body: string; links: [string, string][] }[] = [
  { title: "Tomato Player", when: "Since November 2026", body: "My open-source video player on npm. The core is small, and every skin, plugin and streaming provider is optional.", links: [["Website", "https://playlikeboy.github.io/tomato-player/"], ["Code", "https://github.com/playlikeboy/tomato-player"], ["npm", "https://www.npmjs.com/package/tomato-player"]] },
  { title: "OmniAudit", when: "2026", body: "Scores how visible a brand is to AI search. With one teammate, it reached Round 3 of the Adobe University Hackathon.", links: [["Demo", "https://omniaudit.streamlit.app/"], ["Code", "https://github.com/playlikeboy/omniaudit"]] },
  { title: "Dhwani", when: "2026", body: "The website of my college's music society, designed and built for people who aren't technical, before a fixed event date.", links: [["Website", "https://dhwanibitmesra.in"]] },
  { title: "Kishan AI", when: "2025", body: "A farmer sends a crop photo on Telegram and gets a diagnosis, with weather and market prices. National Top 500, AICTE Productization Fellowship.", links: [["Code", "https://github.com/playlikeboy/KishanAI"]] },
  { title: "AlgoForge", when: "2026", body: "Interview practice sorted by pattern, with solutions in several languages.", links: [["Website", "https://algoforge.shraj.workers.dev/"], ["Code", "https://github.com/playlikeboy/algoforge"]] },
  { title: "MCP Pure", when: "2025", body: "An open-source directory of MCP servers, the plugins that AI agents use.", links: [["Website", "https://mcppure.shraj.workers.dev/"], ["Code", "https://gitlab.com/SH20RAJ/shade-solutions-mcp-pure"]] },
  { title: "NetScopeX", when: "Started in 2026", body: "Metrics and traces in one place. I'm building it to understand the monitoring tools I contribute to.", links: [["Code", "https://github.com/playlikeboy/netscopex"]] },
  { title: "SopPlayer", when: "Since 2024", body: "A video player you add to any web page with one script tag.", links: [["Case study", "/projects/sopplayer"], ["Code", "https://github.com/playlikeboy/Sopplayer"]] },
];

export default function ProjectsPage() {
  return (
    <>
      <Page>
        <PageHead sign="works" title="Eight products, one road">
          <p>
            I founded these, built them and keep them running. Scroll to ride past each one, or pick a logo. {WITH_OTHERS.length + SMALLER.length}{" "}
            <a href="#more" className="a-link">other projects</a> are at the end of the road.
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
        <SectionHeading id="more" aside={<Link href="/open-source" className="a-link">All my open source</Link>}>For other people</SectionHeading>
        <ul className="others">
          {WITH_OTHERS.map((p) => (
            <li key={p.title}>
              <Link href={p.study}>
                <FixDiagram name={p.diagram} />
                <h3 className="pave pave-mixed mt-5 text-[length:var(--pave-1)] !leading-[1.25]">{p.title}</h3>
                <p className="text-muted-foreground">{p.when}</p>
                <p className="mt-2 max-w-[46ch] text-lg leading-snug">{p.body}</p>
              </Link>
            </li>
          ))}
        </ul>

        <SectionHeading>Smaller and older</SectionHeading>
        <ul className="smaller">
          {SMALLER.map((p) => (
            <li key={p.title}>
              <h3 className="text-[1.6rem]">{p.title}</h3>
              <p className="text-muted-foreground">{p.when}</p>
              <p className="mt-2 text-lg leading-snug">{p.body}</p>
              <p className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
                {p.links.map(([label, href]) => (href.startsWith("/") ? <Link key={href} href={href} className="a-link">{label}</Link> : <Ext key={href} href={href}>{label}</Ext>))}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-lg">
          Older experiments are in <Ext href="https://github.com/playlikeboy-archive">playlikeboy-archive</Ext> on GitHub.
        </p>
      </Page>
    </>
  );
}
