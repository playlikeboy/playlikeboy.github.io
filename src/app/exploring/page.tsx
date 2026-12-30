import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { exits, starsOf, starsOn } from "@/data/exploring";
import { Ext, Page, PageHead } from "@/components/sign";

const description =
  "New technology Shaswat Raj is exploring: Blood and Rust, shown refusing a real bug, and eight open-source projects in 3D, containers, hardware, AI, mathematics and learning.";

export const metadata: Metadata = {
  title: { absolute: `Exploring | ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/exploring` },
  openGraph: { title: `Exploring | ${DATA.name}`, description, url: `${DATA.url}/exploring`, images: ["/og.png"] },
};

const LAB = "https://github.com/playlikeboy/playlikeboy.github.io/tree/main/lab/zero-is-a-time";

// The page shows the files lab/zero-is-a-time/run.sh runs, and what it saved.
const lab = (file: string) => readFileSync(join(process.cwd(), "lab/zero-is-a-time", file), "utf8").trimEnd().split("\n");
/** The lines from the first one that matches to the next one that does. */
const cut = (lines: string[], from: RegExp, to: RegExp) => {
  const start = lines.findIndex((l) => from.test(l));
  return lines.slice(start, lines.findIndex((l, i) => i > start && to.test(l)) + 1);
};
const version = (name: string) => lab("out/versions.txt").find((l) => l.startsWith(name))!.split(" ")[1];
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const count = (n: number) => n.toLocaleString("en-GB");

function Code({ lines, file }: { lines: string[]; file: string }) {
  return (
    <figure className="lane-code">
      <figcaption>{file}</figcaption>
      <pre tabIndex={0} aria-label={file}>
        <code>
          {lines.map((l, i) => (
            <span key={i} data-bad={/scheduled \+ delay/i.test(l) ? "" : undefined}>{l.replace(/\t/g, "    ") || " "}{"\n"}</span>
          ))}
        </code>
      </pre>
    </figure>
  );
}

/** A language that will not let the mistake past: the code, a barrier, and the compiler's own words. */
function Refused({
  id, name, line, panel, glow, code, file, says, fixed, facts, children,
}: {
  id: string; name: string; line: string; panel: string; glow: string; code: string[]; file: string; says: string[]; fixed: string; facts: ReactNode; children: ReactNode;
}) {
  return (
    <section id={id} className="tongue night" aria-labelledby={`${id}-h`} style={{ "--panel": panel, "--glow": glow } as CSSProperties}>
      <div className="shell tongue-in">
        <h2 id={`${id}-h`} className="pave tongue-name">{name}</h2>
        <div className="tongue-words">
          <p className="text-[length:var(--step-2)] font-extrabold leading-[1.12] tracking-tight">{line}</p>
          <div className="mt-4 max-w-[46ch] space-y-3 text-lg leading-relaxed">{children}</div>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-semibold">{facts}</p>
        </div>
        <div className="lane" data-motion="">
          <Code lines={code} file={file} />
          <div className="barrier" aria-hidden="true"><i /><b /><i /></div>
          <div className="lane-says">
            <p className="font-bold">It won&apos;t compile. {name} says:</p>
            <pre tabIndex={0} aria-label={`What the ${name} compiler says`}>{says.join("\n")}</pre>
          </div>
          <p className="lane-fix">
            <span>This is the line it accepts. No time in, no prediction out, and midnight still counts:</span>
            <code>{fixed}</code>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function ExploringPage() {
  const accepted = (file: string) => lab(file).find((l) => l.includes(".map"))!.trim();

  return (
    <div className="exploring">
      <Page>
        <PageHead sign="unpaved" title="Roads I haven't driven">
          <p>I&apos;m exploring new technology. Right now that is Blood and Rust, and eight projects by other people are next on the list.</p>
        </PageHead>
      </Page>

      <section className="shell first" aria-labelledby="first-h">
        <div>
          <h2 id="first-h" className="pave pave-mixed text-[length:var(--pave-1)] !leading-[1.28]">Start with a bug I know</h2>
          <div className="mt-4 max-w-[52ch] space-y-4 text-lg leading-relaxed">
            <p>
              A Go library that bus apps use stored &ldquo;this stop has no time&rdquo; as 0. But 0 is also midnight. Add a delay of three minutes, and it
              predicts a bus that doesn&apos;t exist.
            </p>
            <p>
              Go compiled that without a word. I <Ext href="https://github.com/OneBusAway/go-gtfs/pull/464">fixed it</Ext> and{" "}
              <Link href="/blog/zero-is-a-time" className="a-link">wrote it up</Link>. Here is that bug cut down to one line, and then the same line in the
              languages I&apos;m exploring.
            </p>
          </div>
        </div>
        <div className="lane">
          <Code file="Go" lines={cut(lab("stop.go"), /^\/\/ Seconds/, /^}/)} />
          <div className="lane-road" aria-hidden="true" />
          <p className="stop-board"><span className="sr-only">Go prints: </span>{lab("out/go.txt")[0]}</p>
        </div>
      </section>

      <Refused
        id="blood"
        name="Blood"
        line="A brand new language, published in December 2026."
        panel="#6d0c1a"
        glow="#c01a34"
        file={`Blood ${version("blood")}`}
        code={cut(lab("mistake.blood"), /^pub struct/, /^}/)}
        says={lab("out/blood.txt").slice(0, 5)}
        fixed={accepted("blood/main.blood")}
        facts={<><Ext href="https://github.com/anomalyco/blood">anomalyco/blood</Ext><span>{count(starsOf("anomalyco/blood"))} stars</span></>}
      >
        <p>It compiles to native code and WebAssembly, and it checks memory safety with no garbage collector and no lifetimes to write down.</p>
        <p>Every function lists what it touches, such as files or the clock, so a test can swap those out. It is a pre-alpha: good for learning, too early to ship on.</p>
      </Refused>

      <Refused
        id="rust"
        name="Rust"
        line="Most of the projects further down this page are written in it."
        panel="#8f310d"
        glow="#d2561c"
        file={`Rust ${version("rustc")}`}
        code={cut(lab("mistake.rs"), /^struct/, /^fn main/).slice(0, 7)}
        says={lab("out/rust.txt").slice(0, 7)}
        fixed={accepted("fixed.rs")}
        facts={<><Ext href="https://github.com/rust-lang/rust">rust-lang/rust</Ext><span>{count(starsOf("rust-lang/rust"))} stars</span></>}
      >
        <p>A value that may be missing has its own type, so the compiler makes you say what happens when it isn&apos;t there.</p>
        <p>It checks who owns each piece of memory before the program runs. That is slower to write at first, and it removes whole kinds of crash.</p>
      </Refused>

      <Page>
        <p className="mt-8 max-w-measure text-muted-foreground">
          The code and the messages above are real files. <Ext href={LAB}>Run them yourself</Ext>: one script does all three languages.
        </p>
        <div className="mb-10 mt-24 sm:mt-32">
          <h2 className="pave text-[length:var(--pave-2)] !leading-[1.14]">Next exits</h2>
          <p className="mt-3 max-w-[46ch] text-[length:var(--step-1)] leading-snug text-muted-foreground">
            Popular projects that started in 2026, each from a different field. I didn&apos;t make any of them.
          </p>
        </div>
        <ol className="exits">
          {exits.map((e) => (
            <li key={e.repo}>
              <svg className="exit-ramp" viewBox="0 0 120 120" aria-hidden="true">
                <path d="M-14 124C-10 62 34 44 132 44" className="ramp-edge" />
                <path d="M-14 124C-10 62 34 44 132 44" className="ramp-road" />
                <path d="M-14 124C-10 62 34 44 132 44" className="ramp-dash" />
              </svg>
              <div className="exit-words">
                <p className="exit-area">{e.area}</p>
                <h3><Ext href={`https://github.com/${e.repo}`} className="pave pave-mixed exit-name">{e.name}</Ext></h3>
                <p className="exit-what">{e.what}{e.mine && <> <Link href={e.mine.href} className="a-link">{e.mine.text}</Link></>}</p>
              </div>
              <p className="exit-stars"><b>{count(starsOf(e.repo))}</b> stars</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-measure text-muted-foreground">
          Stars are from GitHub on {day(starsOn)}. For work that is finished, see <Link href="/projects" className="a-link">my products</Link> and{" "}
          <Link href="/open-source" className="a-link">my merged pull requests</Link>.
        </p>
      </Page>
    </div>
  );
}
