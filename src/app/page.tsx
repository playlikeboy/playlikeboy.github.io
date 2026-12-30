import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { roles } from "@/data/roles";
import { getPostIndex } from "@/data/blog";
import { fixes } from "@/data/ventures";
import { stage } from "@/data/stage";
import { exits } from "@/data/exploring";
import { CONTRIBUTIONS_REFRESHED } from "@/data/contributions";
import { Ext, Shot } from "@/components/sign";
import { Hero } from "@/components/home/hero";
import { ProductStack } from "@/components/home/product-stack";
import { Workshop } from "@/components/home/workshop";
import { Lit } from "@/components/home/lit";
import { Flap } from "@/components/flap";
import { MergeBoard } from "@/components/merge-board";
import { MergeCity } from "@/components/merge-city";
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

// The road so far. Dates are on the resume and in src/data/claims.ts.
const road: { when: string; what: ReactNode; detail: string }[] = [
  { when: "Class 7", what: "First programs", detail: "Small and messy, to answer one question: can I build this myself?" },
  { when: "2025", what: "Web team, Bitotsav '25", detail: "Built the fest site's frontend and its first QR entry system." },
  { when: "2026", what: <Link href="/projects/bitotsav-2026" className="a-link">Tech Lead, Bitotsav &apos;26</Link>, detail: "Led the platform for about 5,000 participants and ran it live." },
  { when: "2026–27", what: <Ext href="https://acm-bitmesra.github.io">Joint Secretary, ACM BIT Mesra</Ext>, detail: "Built the student chapter's developer platform." },
  { when: "May 2028", what: "Graduating", detail: "B.Tech in Computer Science and Engineering, BIT Mesra." },
];

// One screen each. The other four are below them, and all eight are on /projects.
const FULL = ["campusloop", "ruxs", "sopkit", "raj"];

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
      <Hero>
        <p className="text-[length:clamp(1.4rem,1.05rem+1.15vw,2.15rem)] font-bold leading-[1.16] tracking-tight">
          I build and run my own products, and fix bugs in software I don&apos;t maintain.
        </p>
        <p className="mt-6 flex flex-wrap gap-3">
          <a href="/resume.pdf" className="btn btn-solid"><span>Résumé<span className="max-sm:hidden"> (1 page)</span></span></a>
          <Ext href="https://github.com/playlikeboy" className="btn hero-btn">GitHub</Ext>
          <a href="mailto:sh20raj@gmail.com" className="btn hero-btn">Email me</a>
        </p>
      </Hero>

      <section className="rider night" aria-label="About me">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export: file is pre-sized */}
        <img src="/shots/shaswat-800.webp" width={800} height={800} alt="Shaswat Raj smiling on a red motorcycle on a campus road at night" loading="lazy" decoding="async" className="rider-photo" />
        <div className="rider-words">
          <Lit className="pave pave-mixed text-[length:clamp(2rem,1.1rem+3.3vw,4.6rem)] !leading-[1.3]">
            {`I led the tech for a festival of 5,000 people, I run ${stage.length} products on my own, and other projects have merged ${seriesStats.merged} of my pull requests.`}
          </Lit>
          <dl className="rider-facts">
            <div><dt>Tech Lead</dt><dd>Bitotsav &apos;26, BIT Mesra&apos;s fest</dd></div>
            <div><dt>Joint Secretary</dt><dd>ACM BIT Mesra, 2026–27</dd></div>
            <div><dt>B.Tech CSE</dt><dd>BIT Mesra, until May 2028</dd></div>
          </dl>
        </div>
      </section>

      <section id="systems" className="night" aria-labelledby="products-h">
        <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pb-12 pt-24 sm:pt-36">
          <h2 id="products-h" className="pave text-[length:var(--pave-3)] !leading-[1.12]">Products</h2>
          <p className="max-w-[34ch] pb-4 text-[length:var(--step-1)] leading-snug text-muted-foreground">
            I founded each one and I&apos;m its only engineer, so the billing, the outages and the support inbox are mine too.
          </p>
        </div>
        <ProductStack items={stage.filter((x) => FULL.includes(x.id))} />
        <div className="shell pt-20 sm:pt-28">
          <h3 className="pave text-[length:var(--pave-1)]">Also running</h3>
          <ul className="also">
            {stage.filter((x) => !FULL.includes(x.id)).map(({ id, v, bg, ink }) => (
              <li key={id} data-ink={ink} style={{ "--panel": bg } as CSSProperties}>
                <Link href={v.study}>
                  <span className="also-words">
                    <span className="pave also-name">{v.name}</span>
                    <span className="mt-1 block max-w-[30ch] text-lg font-semibold leading-snug">{v.line}</span>
                  </span>
                  <Shot shot={v.shot} sizes="(min-width: 1024px) 620px, 100vw" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10"><Link href="/projects" className="btn">Ride past all eight</Link></p>
        </div>
      </section>

      <section id="series" className="night pt-24 sm:pt-36" aria-labelledby="oss-h">
        <MergeCity total={seriesStats.merged}>
          <div className="max-w-[44rem]">
            <h2 id="oss-h">
              <Flap value={seriesStats.merged} className="flap-lg !block" />
              <span className="pave mt-5 block text-[length:var(--pave-2)] !leading-[1.14]">Merged</span>
            </h2>
            <p className="mt-3 max-w-[36ch] text-[length:var(--step-1)] leading-snug">
              Pull requests in projects I don&apos;t maintain. Each building is a project, and each lit window is one its maintainers merged.
            </p>
            <p className="mt-6">
              <Link href="/open-source" className="btn btn-solid">See every pull request</Link>
            </p>
          </div>
        </MergeCity>
        <div className="shell">
          <details className="city-counts sign-green sheet sheet-green">
            <summary>The counts, by project and by month</summary>
            <div className="px-5 pb-8 sm:px-10">
              <MergeBoard />
              <p className="mt-6 max-w-measure text-[0.9375rem] text-muted-foreground">
                Counted from GitHub on {day(CONTRIBUTIONS_REFRESHED)}, without my own organisations. Four are from my earlier account, @SH20RAJ. {seriesStats.inReview} more are open.{" "}
                <Link href="/proof" className="a-link">Check the count</Link>
              </p>
            </div>
          </details>
        </div>
      </section>

      <section className="night pt-24 sm:pt-36" aria-labelledby="fixes-h">
        <div className="shell">
          <h2 id="fixes-h" className="pave text-[length:var(--pave-3)] !leading-[1.12]">Fixed</h2>
          <Workshop items={fixes} />
          <p className="mt-12"><Link href="/bugs" className="btn">Every bug I found</Link></p>
        </div>
      </section>

      <section className="night pt-24 sm:pt-36" aria-labelledby="road-h">
        <div className="shell">
          <h2 id="road-h" className="pave pave-mixed max-w-[16ch] text-[length:var(--pave-2)] !leading-[1.22]">From the web team to leading it</h2>
          <ol className="years">
            {road.map((s) => (
              <li key={s.when}>
                <p className="pave years-when">{s.when}</p>
                <div className="years-what">
                  <h3 className="text-[length:clamp(1.35rem,1.1rem+1vw,2rem)]">{s.what}</h3>
                  <p className="mt-1.5 max-w-[38ch] text-lg text-muted-foreground">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-12"><Link href="/story" className="btn">Read the whole story</Link></p>
        </div>
      </section>

      <section id="exploring" className="night pt-24 sm:pt-36" aria-labelledby="ahead-h">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h2 id="ahead-h" className="pave text-[length:clamp(2.8rem,0.6rem+11.5vw,12.5rem)] !leading-[1.12]">Exploring</h2>
            <p className="max-w-[34ch] pb-4 text-[length:var(--step-1)] leading-snug text-muted-foreground">
              New technology I&apos;m learning right now. Both languages refuse to compile a bug I fixed in a Go library.
            </p>
          </div>
          <div className="ahead">
            <Link href="/exploring#blood" style={{ "--panel": "#6d0c1a", "--glow": "#c01a34" } as CSSProperties}>
              <span className="pave">Blood</span>
              <span className="mt-2 block max-w-[30ch] text-lg font-semibold leading-snug">A brand new language, published in December 2026</span>
            </Link>
            <Link href="/exploring#rust" style={{ "--panel": "#8f310d", "--glow": "#d2561c" } as CSSProperties}>
              <span className="pave">Rust</span>
              <span className="mt-2 block max-w-[30ch] text-lg font-semibold leading-snug">Memory safety, checked before the program runs</span>
            </Link>
          </div>
          <p className="mt-8 max-w-[62ch] text-[length:var(--step-1)] leading-snug">
            <b>Next on the list:</b> {exits.map((e) => e.name).join(", ")}.
          </p>
          <p className="mt-8"><Link href="/exploring" className="btn">See what I&apos;m exploring</Link></p>
        </div>
      </section>

      <div className="night pt-24 sm:pt-36">
        <div className="shell grid grid-cols-1 gap-x-20 gap-y-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <section id="writing" aria-labelledby="writing-h">
            <h2 id="writing-h" className="pave text-[length:var(--pave-2)] !leading-[1.14]">Writing</h2>
            <ul className="mt-6 border-t border-border">
              {picks.map((p) => (
                <li key={p.slug} className="border-b border-border">
                  <Link href={`/blog/${p.slug}`} className="write-row">
                    <span className="block text-[length:clamp(1.3rem,1.1rem+0.7vw,1.75rem)] font-bold leading-snug tracking-tight">{p.title}</span>
                    <span className="mt-1 block text-muted-foreground">{day(p.publishedAt)}, {p.topics.join(", ")}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8"><Link href="/blog" className="btn">All {posts.length} posts</Link></p>
          </section>

          <section id="roles" aria-labelledby="roles-h" className="self-start lg:sticky lg:top-24">
            <div className="gantry sign-green sheet sheet-green">
              <h2 id="roles-h" className="pave text-[length:var(--pave-1)] !leading-[1.2]">Hiring for one role?</h2>
              <p className="mt-2 max-w-[40ch] text-lg leading-snug text-muted-foreground">Take the exit. Each page has the evidence for that role, and a résumé to match.</p>
              <ul className="mt-6">
                {roles.map((r) => (
                  <li key={r.slug} className="gantry-exit">
                    <Link href={`/roles/${r.slug}`}>
                      <span>{r.title}</span>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg>
                    </Link>
                    <a href={`/resume-${r.slug}.pdf`} aria-label={`Résumé for ${r.title}, PDF`} className="gantry-pdf">PDF</a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
