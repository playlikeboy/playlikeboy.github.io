import Link from "next/link";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { roles } from "@/data/roles";
import { getBlogPosts } from "@/data/blog";
import { shots } from "@/data/shots";
import { campusloop, fixes, products, raj, ruxs, type Venture } from "@/data/ventures";
import { CONTRIBUTIONS_REFRESHED } from "@/data/contributions";
import { Ext, Shot, State } from "@/components/sign";
import { DistanceBoard } from "@/components/distance-board";
import { board, seriesStats } from "@/lib/series";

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

function VentureLinks({ v, className = "" }: { v: Venture; className?: string }) {
  return (
    <p className={`flex flex-wrap gap-x-5 gap-y-1 font-semibold ${className}`}>
      <Link href={v.study} className="a-link">Case study</Link>
      <Ext href={v.live}>{v.live.replace("https://", "")}</Ext>
      {v.code && <Ext href={v.code}>Code</Ext>}
      {v.source && <Ext href={v.source.href}>{v.source.label}</Ext>}
    </p>
  );
}

function Product({ v, sizes }: { v: Venture; sizes: string }) {
  return (
    <article>
      <Link href={v.study} aria-label={`${v.name} case study`} className="block overflow-hidden rounded-[10px]">
        <Shot shot={v.shot} sizes={sizes} className="shot-edge transition-transform duration-500 ease-out hover:scale-[1.015]" />
      </Link>
      <h3 className="mt-5 text-2xl">{v.name}</h3>
      <p className="mt-1 font-semibold">{v.line}</p>
      <p className="mt-1.5 max-w-measure text-muted-foreground">{v.body}</p>
      <VentureLinks v={v} className="mt-3" />
    </article>
  );
}

// The road so far. Dates are on the resume and in src/data/claims.ts.
const road = [
  { when: "Class 7", what: "First programs", detail: "Small and messy, to answer one question: can I build this myself?" },
  { when: "2025", what: "Web team, Bitotsav '25", detail: "Built the fest site's frontend and its first QR entry system." },
  { when: "2026", what: "Tech Lead, Bitotsav '26", detail: "Led the platform for about 5,000 participants and ran it live.", href: "/projects/bitotsav-2026" },
  { when: "2026–27", what: "Joint Secretary, ACM BIT Mesra", detail: "Built the student chapter's developer platform.", href: "https://acm-bitmesra.github.io" },
  { when: "May 2028", what: "Graduating", detail: "B.Tech in Computer Science and Engineering, BIT Mesra." },
];

export default async function Home() {
  const posts = (await getBlogPosts()).sort((a, b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt));
  const [first, second, ...rest] = products;

  return (
    <>
      <section className="sign-yellow relative" aria-labelledby="name">
        <div className="shell grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="pb-12 pt-10 sm:pt-16 lg:flex lg:min-h-[min(43rem,calc(100svh-7rem))] lg:flex-col lg:justify-center lg:py-14 lg:pr-14">
            <h1 id="name" className="text-[length:var(--step-4)] leading-[0.95] tracking-[-0.035em]">
              Shaswat Raj
            </h1>
            <p className="mt-6 max-w-[24ch] text-[length:var(--step-2)] font-bold leading-[1.15] tracking-tight">
              I build and run my own products, and fix bugs in software I don&apos;t maintain.
            </p>
            <p className="mt-6 max-w-[52ch] text-[length:var(--step-1)] leading-snug">
              Tech Lead of Bitotsav &apos;26, Joint Secretary of ACM BIT Mesra, and a computer science student there until May 2028.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/resume.pdf" className="btn btn-solid"><span>Résumé<span className="hidden sm:inline"> (1 page)</span></span></a>
              <Ext href="https://github.com/playlikeboy" className="btn">GitHub</Ext>
              <a href="mailto:sh20raj@gmail.com" className="btn">Email me</a>
            </div>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:left-[54%] lg:right-0">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export: file is pre-sized */}
          <img
            src="/shots/shaswat-800.webp"
            width={800}
            height={800}
            alt="Shaswat Raj smiling on a red motorcycle on a campus road at night"
            fetchPriority="high"
            className="aspect-square w-full object-cover object-[50%_72%] sm:aspect-[16/10] lg:aspect-auto lg:h-full"
          />
        </div>
      </section>

      <section id="systems" className="shell scroll-mt-24 pt-20 sm:pt-28" aria-labelledby="products-h">
        <h2 id="products-h" className="text-[length:var(--step-3)]">Products I founded and run</h2>
        <p className="mt-4 max-w-measure text-[length:var(--step-1)] leading-snug text-muted-foreground">
          I&apos;m the only engineer on each one, so the billing, the outages and the support inbox are mine too.
        </p>

        <article className="mt-12 grid overflow-hidden rounded-2xl bg-[#5b2be0] text-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="p-7 sm:p-10 lg:py-14">
            <h3 className="text-[length:var(--step-3)]">{campusloop.name}</h3>
            <p className="mt-4 text-[length:var(--step-1)] font-bold leading-snug">{campusloop.line}</p>
            <p className="mt-3 max-w-[46ch] text-white/90">{campusloop.body}</p>
            <VentureLinks v={campusloop} className="mt-6 [--link:0_0%_100%] [--ring:0_0%_100%]" />
          </div>
          <div className="relative min-h-[17rem] sm:min-h-[26rem] lg:min-h-[32rem]">
            <Shot
              shot={shots.campusloop}
              sizes="(min-width: 1024px) 900px, 130vw"
              className="absolute left-7 top-2 !w-[130%] max-w-none sm:left-10 lg:left-0 lg:top-14 lg:!w-[56rem]"
            />
            <Shot
              shot={shots.campusloopPhone}
              sizes="240px"
              className="absolute -bottom-24 right-6 !w-32 !rounded-[1.4rem] shadow-[0_18px_40px_-10px_rgb(10_5_40/0.65)] ring-4 ring-[#171022] sm:right-10 sm:!w-52 lg:!w-60"
            />
          </div>
        </article>

        <article className="mt-8 overflow-hidden rounded-2xl bg-[#fff0cb] text-ink lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="lg:order-last lg:self-center lg:p-10 p-7 sm:p-10">
            <h3 className="text-[length:var(--step-3)]">{ruxs.name}</h3>
            <p className="mt-4 text-[length:var(--step-1)] font-bold leading-snug">{ruxs.line}</p>
            <p className="mt-3 max-w-[46ch]">{ruxs.body}</p>
            <VentureLinks v={ruxs} className="mt-6 [--link:var(--ink)] [--ring:var(--ink)]" />
          </div>
          <Shot shot={shots.ruxs} sizes="(min-width: 1024px) 740px, 100vw" className="h-full !rounded-none object-cover object-[60%_50%]" />
        </article>

        <div className="mt-20 grid gap-x-8 gap-y-16 lg:grid-cols-2">
          <Product v={first} sizes="(min-width: 1024px) 600px, 100vw" />
          <Product v={second} sizes="(min-width: 1024px) 600px, 100vw" />
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-3">
          {rest.map((v) => (
            <Product key={v.name} v={v} sizes="(min-width: 768px) 390px, 100vw" />
          ))}
        </div>
      </section>

      <section id="side-projects" className="asphalt mt-24 scroll-mt-24" aria-labelledby="raj-h">
        <div className="shell grid items-center gap-x-14 gap-y-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Shot shot={shots.raj} sizes="(min-width: 1024px) 700px, 100vw" />
          <div>
            <h2 id="raj-h" className="text-[length:var(--step-2)]">{raj.name}</h2>
            <p className="mt-3 text-[length:var(--step-1)] font-bold leading-snug">{raj.line}</p>
            <p className="mt-3 text-muted-foreground">{raj.body}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
              <Ext href={raj.live} className="btn border-sign-yellow bg-sign-yellow !text-ink hover:!bg-white">Play it</Ext>
              <Link href={raj.study} className="a-link">Case study</Link>
              <Ext href={raj.code!}>Code</Ext>
            </div>
          </div>
        </div>
      </section>

      <section id="series" className="shell scroll-mt-20 pt-20 sm:pt-28" aria-labelledby="oss-h">
        <DistanceBoard className="sign-green rounded-2xl p-2.5 sm:p-3">
          <div className="grid gap-x-16 gap-y-10 rounded-[0.7rem] border-[3px] border-white px-5 py-9 sm:p-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:p-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 id="oss-h" className="text-[length:var(--step-3)]">
                {seriesStats.merged} pull requests merged in projects I don&apos;t maintain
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
            <table className="w-full border-collapse self-start">
              <caption className="sr-only">Merged pull requests by project</caption>
              <thead className="sr-only">
                <tr><th scope="col">Project</th><th scope="col">Merged pull requests</th></tr>
              </thead>
              <tbody>
                {board.rows.map((r) => (
                  <tr key={r.name} className="border-b border-border">
                    <th scope="row" className="py-2.5 text-left">
                      <span className="block text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{r.name}</span>
                      <span className="block text-[0.9375rem] font-normal leading-snug text-muted-foreground">{r.about}</span>
                    </th>
                    <td className="py-2.5 pl-4 text-right align-top text-3xl font-extrabold leading-none tabular-nums tracking-tight sm:text-4xl">{r.count}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="pt-4 text-left text-xl font-semibold leading-tight">{board.others.projects} other projects</th>
                  <td className="pt-3.5 text-right text-3xl font-extrabold leading-none tabular-nums tracking-tight sm:text-4xl">{board.others.count}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </DistanceBoard>
      </section>

      <section className="shell pt-20 sm:pt-28" aria-labelledby="fixes-h">
        <h2 id="fixes-h" className="text-[length:var(--step-3)]">What I fixed</h2>
        <ul className="mt-10 border-t-2 border-foreground">
          {fixes.map((f) => (
            <li key={f.pr} className="grid gap-x-10 gap-y-3 border-b border-border py-7 lg:grid-cols-[14rem_minmax(0,1fr)]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 lg:block">
                <p className="text-lg font-bold leading-tight">{f.project}</p>
                <p className="flex items-center gap-2 text-muted-foreground lg:mt-1.5">
                  <State state={f.state} /> {f.lang}
                </p>
              </div>
              <div>
                <h3 className="text-[1.4rem] sm:text-[1.65rem]">{f.title}</h3>
                <p className="mt-2 max-w-measure text-muted-foreground">{f.body}</p>
                <p className="mt-2.5 flex flex-wrap gap-x-5 font-semibold">
                  <Ext href={f.pr}>{f.prLabel}</Ext>
                  {f.post && <Link href={f.post} className="a-link">Read the write-up</Link>}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/bugs" className="a-link font-semibold">Bug journal: every bug I reproduced and filed</Link>
        </p>
      </section>

      <section className="asphalt mt-24 overflow-hidden" aria-labelledby="road-h">
        <div className="shell pb-20 pt-16 sm:pb-24 sm:pt-20">
          <h2 id="road-h" className="text-[length:var(--step-3)]">From the web team to leading it</h2>
          <div className="relative mt-10 lg:mt-14">
            <div className="road-line-v absolute inset-y-1 left-0 lg:hidden" aria-hidden="true" />
            <div className="road-line -mr-[50vw] hidden lg:block" aria-hidden="true" />
            <ol className="grid gap-y-9 pl-9 lg:grid-cols-5 lg:gap-x-8 lg:pl-0 lg:pt-8">
              {road.map((s) => (
                <li key={s.when}>
                  <p className="text-3xl font-extrabold leading-none tracking-tight text-sign-yellow">{s.when}</p>
                  <h3 className="mt-3 text-lg">
                    {!s.href ? s.what : s.href.startsWith("/") ? (
                      <Link href={s.href} className="underline decoration-white/50 hover:decoration-white">{s.what}</Link>
                    ) : (
                      <Ext href={s.href} className="underline decoration-white/50 hover:decoration-white">{s.what}</Ext>
                    )}
                  </h3>
                  <p className="mt-1.5 max-w-[34ch] text-muted-foreground">{s.detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-10"><Link href="/story" className="a-link font-semibold">Read the whole story</Link></p>
        </div>
      </section>

      <div className="shell grid gap-x-16 gap-y-20 pt-20 sm:pt-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <section id="writing" className="scroll-mt-24" aria-labelledby="writing-h">
          <h2 id="writing-h" className="text-[length:var(--step-2)]">Writing</h2>
          <ul className="mt-6 border-t-2 border-foreground">
            {posts.slice(0, 5).map((p) => (
              <li key={p.slug} className="border-b border-border">
                <Link href={`/blog/${p.slug}`} className="row-link block py-4">
                  <span className="row-title block text-xl font-bold leading-snug tracking-tight">{p.metadata.title}</span>
                  <time dateTime={p.metadata.publishedAt} className="mt-1 block text-[0.9375rem] text-muted-foreground">{day(p.metadata.publishedAt)}</time>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5"><Link href="/blog" className="a-link font-semibold">All {posts.length} posts</Link></p>
        </section>

        <section id="roles" className="scroll-mt-24" aria-labelledby="roles-h">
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
