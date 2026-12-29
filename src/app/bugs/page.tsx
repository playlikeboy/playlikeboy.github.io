import Link from "next/link";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { bugs, type Bug, type BugStatus } from "@/data/bugs";
import { Ext, Page, PageHead } from "@/components/sign";
import { FixDiagram } from "@/components/fix-diagram";

const description =
  "Bugs Shaswat Raj found in software other people maintain: OneBusAway, ORAS, Kiwix, Kmesh, Jaeger, Gemini CLI and more. Each one reproduced, reported, and fixed where possible.";

export const metadata: Metadata = {
  title: { absolute: `Bug journal | ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/bugs` },
  openGraph: { title: `Bug journal | ${DATA.name}`, description, url: `${DATA.url}/bugs`, images: ["/og.png"] },
};

type Kind = "mine" | "review" | "theirs" | "open";
const KIND: Record<BugStatus, Kind> = { "fixed (merged)": "mine", "fix in review": "review", "fix ready": "review", "fixed by others": "theirs", reported: "open" };
const KINDS: [Kind, string, string][] = [
  ["mine", "I fixed it", "My fix is merged"],
  ["review", "Fix waiting", "I wrote a fix, and it is waiting on the maintainers"],
  ["theirs", "They fixed it", "I reported it, and someone else fixed it"],
  ["open", "Still open", "Reported, not fixed yet"],
];

const HOLES = [
  "M13 34C9 24 18 13 31 12c9-1 20 1 26 8 6 8 3 18-4 23-8 6-19 6-27 3-6-2-11-6-13-12Z",
  "M9 28c1-9 12-15 23-15 7 0 12 3 18 5 8 3 12 10 8 17-3 7-13 11-22 11-6 0-10-3-16-4C13 40 8 36 9 28Z",
  "M16 18c7-7 20-7 29-4 9 2 14 9 13 17-2 9-11 12-19 14-9 2-21 1-26-7-4-7-2-15 3-20Z",
];

/** One bug as a pothole: patched, coned off, or circled in paint. */
function Hole({ kind, i }: { kind: Kind; i: number }) {
  const d = HOLES[i % 3];
  return (
    <svg viewBox="0 0 68 60" aria-hidden="true">
      {kind === "mine" || kind === "theirs" ? (
        <>
          <path d="M10 13h47l3 32-50 3z" fill="#0c0f13" stroke="#3b444e" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M22 30l9 9 16-19" fill="none" stroke={kind === "mine" ? "#2fe08f" : "#e9eef3"} strokeWidth="6" />
        </>
      ) : (
        <>
          <path d={d} fill="#050709" /><path d={d} fill="none" stroke="#4a545f" strokeWidth="1.8" />
          <path d={d} fill="none" stroke="#000" strokeWidth="5" transform="translate(6.8 7.4) scale(.8 .74)" opacity=".6" />
          {kind === "review" ? (
            <g><path d="M36 9 47 41H25Z" fill="#ff6a1f" /><path d="M32.600 19h6.800l2.400 7H30.200zM28.300 31.500h15.400l1.600 4.500H26.700z" fill="#fff" /><path d="M20 41h32v5H20z" fill="#d9500e" /></g>
          ) : (
            <ellipse cx="34" cy="29" rx="31" ry="25" fill="none" stroke="#ffc814" strokeWidth="3.400" strokeDasharray="150 9 22 5" strokeLinecap="round" />
          )}
        </>
      )}
    </svg>
  );
}

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const idOf = (b: Bug) => `bug-${(b.issueUrl ?? b.fixUrl)!.replace("https://github.com/", "").replace(/\/(issues|pull)\//, "-").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
const short = (url: string) => url.replace(/^https:\/\/github\.com\/[^/]+\//, "").replace(/\/(issues|pull)\//, " #");

export default function BugsPage() {
  const order = KINDS.map(([k]) => k);
  const byDate = [...bugs].sort((a, b) => a.date.localeCompare(b.date));
  const list = [...bugs].sort((a, b) => order.indexOf(KIND[a.status]) - order.indexOf(KIND[b.status]) || Number(!!b.diagram) - Number(!!a.diagram) || b.date.localeCompare(a.date));
  const count = (k: Kind) => bugs.filter((b) => KIND[b.status] === k).length;
  const projects = new Set(bugs.map((b) => b.project)).size;

  return (
    <div className="bugs">
      <Page>
        <PageHead sign="beetle" title="Holes in other people's roads">
          <p>
            {bugs.length} bugs I found in {projects} projects I don&apos;t maintain. I made each one happen again before reporting it, and wrote the fix where I could.
          </p>
        </PageHead>
      </Page>

      <section className="holes night" aria-label="Every bug, oldest first">
        <div className="shell">
          <fieldset className="holes-key">
            <legend className="sr-only">Show</legend>
            {[["all", "All", "Every bug"] as const, ...KINDS].map(([k, label, title]) => (
              <label key={k} title={title}>
                <input type="radio" name="kind" id={`k-${k}`} defaultChecked={k === "all"} className="sr-only" />
                {k !== "all" && <Hole kind={k} i={1} />}
                <span>{label} <b>{k === "all" ? bugs.length : count(k)}</b></span>
              </label>
            ))}
          </fieldset>
        </div>
        <ol className="holes-road">
          {byDate.map((b, i) => (
            <li key={idOf(b)} data-kind={KIND[b.status]}>
              <a href={`#${idOf(b)}`} aria-label={`${b.title}, ${b.project}`}>
                <Hole kind={KIND[b.status]} i={i} />
                <span className="holes-tip" aria-hidden="true"><b>{b.project.split("/")[1]}</b>{b.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <Page>
        <ol className="bug-list">
          {list.map((b) => (
            <li key={idOf(b)} id={idOf(b)} data-kind={KIND[b.status]} className="bug" data-pic={b.diagram ? "" : undefined}>
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-2.5 text-muted-foreground">
                  <span className="bug-hole"><Hole kind={KIND[b.status]} i={0} /></span>
                  <span className="font-bold text-foreground">{b.project}</span>
                  <span>{b.language}</span>
                  <time dateTime={b.date}>{day(b.date)}</time>
                </p>
                <h2 className="mt-2 max-w-[26ch] text-[length:clamp(1.55rem,1.2rem+1.2vw,2.3rem)] leading-[1.12]">{b.title}</h2>
                <p className="mt-3 max-w-[60ch] text-lg leading-relaxed">{b.symptom}</p>
                {b.fix && <p className="mt-2 max-w-[60ch] text-lg leading-relaxed"><b>The fix.</b> {b.fix}</p>}
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
                  {b.post && <Link href={b.post} className="a-link">Read the write-up</Link>}
                  {b.fixUrl && <Ext href={b.fixUrl}>{b.fixLabel ?? "Fix"}</Ext>}
                  {b.issueUrl && <Ext href={b.issueUrl}>Report: {short(b.issueUrl)}</Ext>}
                </p>
              </div>
              {b.diagram && <div data-motion=""><FixDiagram name={b.diagram} /></div>}
            </li>
          ))}
        </ol>
      </Page>
    </div>
  );
}
