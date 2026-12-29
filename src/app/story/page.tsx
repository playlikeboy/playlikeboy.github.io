import Link from "next/link";
import type { ReactNode } from "react";
import { FixDiagram } from "@/components/fix-diagram";
import { Logo } from "@/components/logos";
import { Page, PageHead, Shot } from "@/components/sign";
import { shots } from "@/data/shots";
import { stage } from "@/data/stage";
import { seriesStats } from "@/lib/series";

const L = ({ href, children }: { href: string; children: ReactNode }) => <Link href={href} className="a-link">{children}</Link>;

const chapters: { when: string; title: string; text: ReactNode; picture?: ReactNode }[] = [
  {
    when: "Class 7",
    title: "Can I build this myself?",
    text: (
      <>
        <p>That was the whole plan. The first programs were small and sometimes messy, and I made them to find out.</p>
        <p>I still learn that way. I turn an idea into something people can use, see what breaks, and fix that.</p>
      </>
    ),
    // eslint-disable-next-line @next/next/no-img-element -- static export: file is pre-sized
    picture: <img src="/shots/shaswat-800.webp" width={800} height={800} alt="Shaswat Raj smiling on a red motorcycle on a campus road at night" className="tale-photo" />,
  },
  {
    when: "2024",
    title: "One tools site, then 1,014 tools",
    text: (
      <>
        <p>
          <L href="/projects/sopkit">SopKit</L> began as 30tools.com. Most of its tools work on your own device, so there is almost no server to pay for, and in one 30-day window it answered 4.3 million requests.
        </p>
        <p>It taught me what speed, search and design each do to a site that strangers have to find by themselves.</p>
      </>
    ),
    picture: <Shot shot={shots.sopkit} sizes="(min-width: 1024px) 44rem, 100vw" />,
  },
  {
    when: "2025",
    title: "One person on the web team",
    text: <p>For Bitotsav &apos;25, BIT Mesra&apos;s festival, I built the site&apos;s frontend and its first QR entry system.</p>,
  },
  {
    when: "2026",
    title: "A year later, I led it",
    text: (
      <>
        <p>
          <L href="/projects/bitotsav-2026">Bitotsav &apos;26</L> had about 5,000 participants, and its whole platform was mine to run. The hardest part wasn&apos;t the code. It was a gate with no mobile network and a queue in front of it.
        </p>
        <p>
          Leading taught me what coding hadn&apos;t. Most of the job is getting the real requirement out of people who aren&apos;t engineers, and keeping a date that won&apos;t move. That year I also became Joint Secretary of the college&apos;s ACM chapter.
        </p>
      </>
    ),
    picture: <div data-motion=""><FixDiagram name="gate" /></div>,
  },
  {
    when: `${stage.length} products`,
    title: "Every job, not just the code",
    text: (
      <>
        <p>I founded these and I&apos;m the only engineer on each. That means the billing, the outages and the support inbox are mine as well.</p>
        <ul className="tale-logos" data-motion="">
          {stage.map(({ id, v }) => (
            <li key={id}><Link href={v.study}><Logo name={id} /><span>{v.name.split(":")[0]}</span></Link></li>
          ))}
        </ul>
      </>
    ),
  },
  {
    when: `${seriesStats.merged} merges`,
    title: "Then I went into other people's code",
    text: (
      <>
        <p>
          In March 2026 Google&apos;s <L href="/projects/gemini-cli">Gemini CLI</L> merged a fix of mine. Since then it has been OneBusAway, ORAS, Preact, Editor.js, Radix UI and <L href="/open-source">many more</L>.
        </p>
        <p>
          It keeps me humble. A fix isn&apos;t finished because it works on my machine. It has to make sense in a codebase I met last week, get past a reviewer who has never heard of me, and help people I&apos;ll never meet.
        </p>
      </>
    ),
  },
  {
    when: "May 2028",
    title: "I graduate. What comes next?",
    text: (
      <>
        <p>
          I&apos;m looking for a team that will trust me with real problems, and has people better than me to learn from. As an intern now or a new grad later, in <L href="/roles/sde">software</L>, <L href="/roles/fde">forward deployed</L> or <L href="/roles/devops">platform</L> engineering.
        </p>
        <p className="font-bold">I still have a lot to learn. That&apos;s part of the point.</p>
        <p className="flex flex-wrap gap-3 pt-3 text-base">
          <a href="/resume.pdf" className="btn btn-solid">Résumé (1 page)</a>
          <a href="mailto:sh20raj@gmail.com" className="btn">Email me</a>
        </p>
      </>
    ),
  },
];

const RULES = [
  ["Start with the problem", "Who needs this, and why? What to build comes after that."],
  ["Learn by shipping", "Release a small version, see what breaks, and learn from it."],
  ["Own the whole loop", "Frontend, backend, deploys, debugging and the documentation."],
  ["Leave it better", "The next person in the code should have an easier day than I did."],
];

export default function StoryPage() {
  return (
    <Page>
      <PageHead sign="winding" title="How I got here">
        <p>I didn&apos;t set out to build a career. I set out to build things, and kept going.</p>
      </PageHead>

      <ol className="tale">
        {chapters.map((c) => (
          <li key={c.when} data-pic={c.picture ? "" : undefined}>
            <p className="pave pave-mixed tale-when">{c.when}</p>
            <div className="tale-text">
              <h2 className="text-[length:var(--step-2)]">{c.title}</h2>
              {c.text}
            </div>
            {c.picture && <div className="tale-picture">{c.picture}</div>}
          </li>
        ))}
      </ol>

      <section aria-labelledby="rules" className="mt-24">
        <h2 id="rules" className="pave text-[length:var(--pave-2)] !leading-[1.14]">How I work</h2>
        <dl className="tale-rules">
          {RULES.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>
    </Page>
  );
}
