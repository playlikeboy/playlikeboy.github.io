import Link from "next/link";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { roles } from "@/data/roles";
import { getPostIndex } from "@/data/blog";
import { DatePlate } from "@/components/date-plate";
import { campusloop, fixes, products, raj, ruxs } from "@/data/ventures";
import { CONTRIBUTIONS_REFRESHED } from "@/data/contributions";
import { Ext, State } from "@/components/sign";
import { CareerRoad, type Stop } from "@/components/career-road";
import { FixDiagram } from "@/components/fix-diagram";
import { Flap } from "@/components/flap";
import { HeroRoad } from "@/components/road/hero-road";
import { MergeBoard } from "@/components/merge-board";
import { ProductStage, type StageItem } from "@/components/product-stage";
import { DistanceBoard } from "@/components/distance-board";
import { seriesStats } from "@/lib/series";

const title = "Shaswat Raj: software engineer and founder";
const description = `I build and run my own products (CampusLoop, RUXs, SopKit) and fix bugs in software other people maintain: ${seriesStats.merged} merged pull requests in OneBusAway, ORAS, Preact, Editor.js, Gemini CLI and more. B.Tech CSE, BIT Mesra, 2028.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: DATA.url },
  openGraph: {
    title,
    description,
    url: DATA.url,
    siteName: DATA.name,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "profile",
  },
  twitter: { card: "summary_large_image", title, description, creator: "@SH20RAJ", images: ["/og.png"] },
};

const day = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

// The stage opens on CampusLoop. Grounds come from each product's own colours.
const stage: StageItem[] = [
  { id: "campusloop", v: campusloop, bg: "#5b2be0", ink: "light" },
  { id: "ruxs", v: ruxs, bg: "#ffe9b5", ink: "dark" },
  { id: "sopkit", v: products[0], bg: "#1c4fd6", ink: "light" },
  { id: "indexfast", v: products[1], bg: "#c8f51e", ink: "dark" },
  { id: "daksha", v: products[2], bg: "#ffc9bf", ink: "dark" },
  { id: "sketchflow", v: products[3], bg: "#cfe6d3", ink: "dark" },
  { id: "scriptly", v: products[4], bg: "#1d2024", ink: "light" },
  { id: "raj", v: raj, bg: "#5a1a10", ink: "light" },
];

// The road so far. Dates are on the resume and in src/data/claims.ts.
const roadLink = "underline decoration-white/50 hover:decoration-white";
const road: Stop[] = [
  { when: "Class 7", what: "First programs", detail: "Small and messy, to answer one question: can I build this myself?" },
  { when: "2025", what: "Web team, Bitotsav '25", detail: "Built the fest site's frontend and its first QR entry system." },
  { when: "2026", what: "Tech Lead, Bitotsav '26", detail: "Led the platform for about 5,000 participants and ran it live.", link: <Link href="/projects/bitotsav-2026" className={roadLink}>Tech Lead, Bitotsav &apos;26</Link> },
  { when: "2026–27", what: "Joint Secretary, ACM BIT Mesra", detail: "Built the student chapter's developer platform.", link: <Ext href="https://acm-bitmesra.github.io" className={roadLink}>Joint Secretary, ACM BIT Mesra</Ext> },
  { when: "May 2028", what: "Graduating", detail: "B.Tech in Computer Science and Engineering, BIT Mesra." },
];

// A mix for a first visit: recent fixes, product notes, and an older guide.
const PICKS = [
  "service-days-and-daylight-saving",
  "a-road-in-svg",
  "launching-campusloop-on-peerlist",
  "block-lookup-memoization-in-maglev",
  "offline-entry-with-signed-qr",
  "make-your-website-work-offline",
];

export default function Home() {
  const posts = getPostIndex();
  const picks = posts.filter((p) => PICKS.includes(p.slug));

  return (
    <>
      <section className="hero" aria-labelledby="name">
        <HeroRoad />
        <div className="shell hero-in">
          <div className="gantry text-ink">
            <div className="flex h-full flex-col justify-center px-5 pb-6 pt-7 sm:px-9 sm:pb-8 sm:pt-9">
              <h1 id="name" className="text-[length:clamp(3.1rem,1.4rem+6vw,5.75rem)] lg:text-[length:clamp(4rem,1.43rem+4.8vw,5.75rem)] leading-[0.92] tracking-[-0.035em]">Shaswat Raj</h1>
              <p className="mt-4 max-w-[31ch] text-[length:clamp(1.4rem,1.1rem+1.1vw,2.1rem)] font-bold leading-[1.14] tracking-tight">
                I build and run my own products, and fix bugs in software I don&apos;t maintain.
              </p>
              <p className="mt-4 max-w-[54ch] leading-snug sm:text-lg sm:leading-snug">
                Tech Lead of Bitotsav &apos;26, Joint Secretary of ACM BIT Mesra, and a computer science student there until May 2028.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 [--foreground:var(--ink)]">
                <a href="/resume.pdf" className="btn btn-solid"><span>Résumé<span className="hidden sm:inline"> (1 page)</span></span></a>
                <Ext href="https://github.com/playlikeboy" className="btn">GitHub</Ext>
                <a href="mailto:sh20raj@gmail.com" className="btn">Email me</a>
              </div>
            </div>
          </div>
          <div className="gantry">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export: file is pre-sized */}
            <img
              src="/shots/shaswat-800.webp"
              width={800}
              height={800}
              alt="Shaswat Raj smiling on a red motorcycle on a campus road at night"
              fetchPriority="high"
              className="hero-photo"
            />
          </div>
        </div>
        <Link href="/ride" className="hero-ride">Ride this road</Link>
      </section>

      <section id="systems" className="shell pt-16 sm:pt-24" aria-labelledby="products-h">
        <h2 id="products-h" className="text-[length:var(--step-3)]">Products I founded and run</h2>
        <p className="mb-8 mt-4 max-w-measure text-[length:var(--step-1)] leading-snug text-muted-foreground">
          I&apos;m the only engineer on each one, so the billing, the outages and the support inbox are mine too. Pick one.
        </p>
        <ProductStage items={stage} />
      </section>

      <section id="series" className="shell pt-20 sm:pt-28" aria-labelledby="oss-h">
        <DistanceBoard className="sign-green rounded-2xl p-2.5 sm:p-3">
          <div className="grid gap-x-16 gap-y-10 rounded-[0.7rem] border-[3px] border-white px-5 py-9 sm:p-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:p-12">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 id="oss-h" className="text-[length:var(--step-2)]">
                <Flap value={seriesStats.merged} className="flap-lg mb-4 !block" />
                pull requests merged in projects I don&apos;t maintain
              </h2>
              <p className="mt-6 max-w-[40ch] text-[length:var(--step-1)] leading-snug">
                Other people&apos;s code, other people&apos;s reviews. {seriesStats.inReview} more are open.
              </p>
              <p className="mt-6">
                <Link href="/open-source" className="btn border-white bg-white !text-ink hover:!bg-sign-yellow">See every pull request</Link>
              </p>
              <p className="mt-6 max-w-[42ch] text-[0.9375rem] text-muted-foreground">
                Counted from GitHub on {day(CONTRIBUTIONS_REFRESHED)}, without my own organisations. Four are from my earlier account, @SH20RAJ.{" "}
                <Link href="/proof" className="a-link">Check the count</Link>
              </p>
            </div>
            <MergeBoard />
          </div>
        </DistanceBoard>
      </section>

      <section className="shell pt-20 sm:pt-28" aria-labelledby="fixes-h">
        <h2 id="fixes-h" className="text-[length:var(--step-3)]">What I fixed</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {fixes.map((f) => (
            <li key={f.pr} className="flex flex-col">
              <FixDiagram name={f.diagram} />
              <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-muted-foreground">
                <span className="font-bold text-foreground">{f.project}</span> {f.lang} <State state={f.state} />
              </p>
              <h3 className="mt-2 text-[1.4rem]">{f.title}</h3>
              <p className="mt-2 max-w-measure text-muted-foreground">{f.body}</p>
              <p className="mt-2.5 flex flex-wrap gap-x-5 font-semibold">
                <Ext href={f.pr}>{f.prLabel}</Ext>
                {f.post && <Link href={f.post} className="a-link">Read the write-up</Link>}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-12">
          <Link href="/bugs" className="a-link font-semibold">Bug journal: every bug I reproduced and filed</Link>
        </p>
      </section>

      <section className="asphalt mt-24 overflow-hidden" aria-labelledby="road-h">
        <div className="shell pb-20 pt-16 sm:pb-24 sm:pt-20">
          <h2 id="road-h" className="text-[length:var(--step-3)]">From the web team to leading it</h2>
          <div className="mt-10"><CareerRoad stops={road} /></div>
          <p className="mt-10"><Link href="/story" className="a-link font-semibold">Read the whole story</Link></p>
        </div>
      </section>

      <div className="shell grid gap-x-16 gap-y-20 pt-20 sm:pt-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <section id="writing" aria-labelledby="writing-h">
          <h2 id="writing-h" className="text-[length:var(--step-2)]">Writing</h2>
          <ul className="mt-6 border-t-2 border-foreground">
            {picks.map((p) => (
              <li key={p.slug} className="border-b border-border">
                <Link href={`/blog/${p.slug}`} className="row-link post-row !py-4">
                  <DatePlate date={p.publishedAt} />
                  <span className="self-center">
                    <span className="row-title block text-xl font-bold leading-snug tracking-tight">{p.title}</span>
                    <span className="mt-0.5 block text-[0.9375rem] text-muted-foreground">{p.topics.join(", ")}, {p.publishedAt.slice(0, 4)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5"><Link href="/blog" className="a-link font-semibold">All {posts.length} posts</Link></p>
        </section>

        <section id="roles" aria-labelledby="roles-h">
          <h2 id="roles-h" className="text-[length:var(--step-2)]">Hiring for one role?</h2>
          <p className="mt-3 text-muted-foreground">Each page has the evidence for that role, with a résumé to match.</p>
          <ul className="mt-6 border-t-2 border-foreground">
            {roles.map((r) => (
              <li key={r.slug} className="flex items-baseline justify-between gap-4 border-b border-border">
                <Link href={`/roles/${r.slug}`} className="row-link min-w-0 flex-1 py-3.5">
                  <span className="row-title text-lg font-bold leading-snug">{r.title}</span>
                </Link>
                <a href={`/resume-${r.slug}.pdf`} aria-label={`Résumé for ${r.title}, PDF`} className="a-link shrink-0 py-3.5 font-semibold">PDF</a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
