"use client";

import Link from "next/link";
import { useState } from "react";
import { DatePlate } from "@/components/date-plate";
import { Ext } from "@/components/sign";
import { monthYear, shortDate } from "@/lib/dates";

export interface Day {
  date: string;
  merges: { title: string; project: string; number: number; url: string }[];
  posts: { title: string; slug: string }[];
  launches: { title: string; note: string; href: string }[];
}

const KINDS = ["Everything", "Merges", "Posts", "Launches"] as const;
type Kind = (typeof KINDS)[number];

/** One block per day of the month, taller on days with more merges. */
function MonthStrip({ month, days }: { month: string; days: Day[] }) {
  const [y, m] = month.split("-").map(Number);
  const length = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const top = Math.max(1, ...days.map((d) => d.merges.length));
  const total = days.reduce((n, d) => n + d.merges.length, 0);
  if (total < 2) return null;
  return (
    <div className="strip" data-motion="" role="img" aria-label={`${total} pull requests merged in ${monthYear(`${month}-01`)}. The busiest day had ${top}.`}>
      {Array.from({ length }, (_, i) => {
        const n = days.find((d) => Number(d.date.slice(8)) === i + 1)?.merges.length ?? 0;
        return <span key={i} title={n ? `${i + 1}: ${n} merged` : undefined} className={n ? "bar" : "strip-empty"} style={{ height: n ? `${Math.max(12, (n / top) * 100)}%` : undefined, animationDelay: `${i * 18}ms` }} />;
      })}
    </div>
  );
}

function Merges({ merges }: { merges: Day["merges"] }) {
  const by = new Map<string, number>();
  merges.forEach((m) => by.set(m.project, (by.get(m.project) ?? 0) + 1));
  const link = (m: Day["merges"][number]) => (
    <a href={m.url} target="_blank" rel="noopener noreferrer" className="row-link block py-1.5 leading-snug">
      <span className="row-title [overflow-wrap:anywhere]">{m.title}</span> <span className="whitespace-nowrap text-muted-foreground">{m.project} #{m.number}</span>
    </a>
  );
  if (merges.length === 1) return <div>{link(merges[0])}</div>;
  return (
    <details className="group">
      <summary className="cursor-pointer py-1.5 leading-snug marker:text-muted-foreground">
        <b>{merges.length} pull requests merged</b>
        <span className="text-muted-foreground"> in {[...by].sort((a, b) => b[1] - a[1]).map(([p, n]) => (n > 1 ? `${p} (${n})` : p)).join(", ")}</span>
      </summary>
      <ul className="mb-2 pl-5">{merges.map((m) => <li key={m.url}>{link(m)}</li>)}</ul>
    </details>
  );
}

export function TimelineList({ days }: { days: Day[] }) {
  const [kind, setKind] = useState<Kind>("Everything");
  const want = (k: Kind) => kind === "Everything" || kind === k;
  const shown = days.filter((d) => (want("Merges") && d.merges.length) || (want("Posts") && d.posts.length) || (want("Launches") && d.launches.length));
  const months = [...new Set(shown.map((d) => d.date.slice(0, 7)))];
  return (
    <>
      <div role="group" aria-label="Show" className="flex flex-wrap gap-2">
        {KINDS.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className="chip">{k}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} days</p>
      {months.map((month) => {
        const inMonth = shown.filter((d) => d.date.startsWith(month));
        const merged = inMonth.reduce((n, d) => n + d.merges.length, 0);
        return (
          <section key={month} className="mt-14 grid gap-x-12 gap-y-5 lg:grid-cols-[17rem_minmax(0,1fr)]" aria-labelledby={`m${month}`}>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 id={`m${month}`} className="text-[length:var(--step-2)]">{monthYear(`${month}-01`)}</h2>
              {want("Merges") && merged > 0 && <p className="mt-1 text-muted-foreground">{merged} merged</p>}
              {want("Merges") && <MonthStrip month={month} days={inMonth} />}
            </div>
            <ol className="tl">
              {inMonth.map((d) => (
                <li key={d.date} className="tl-day">
                  <DatePlate date={d.date} />
                  <div className="min-w-0 self-center">
                    <h3 className="sr-only">{shortDate(d.date)}</h3>
                    {want("Launches") && d.launches.map((l) => (
                      <div key={l.title} className="py-1.5">
                        <p className="text-[1.35rem] font-extrabold leading-tight tracking-tight">
                          {l.href.startsWith("/") ? <Link href={l.href} className="decoration-2 underline-offset-4 hover:underline">{l.title}</Link> : <Ext href={l.href} className="decoration-2 underline-offset-4 hover:underline">{l.title}</Ext>}
                          <span className="state state-wait ml-2.5 -translate-y-0.5 tracking-normal">launch</span>
                        </p>
                        <p className="mt-1 text-muted-foreground">{l.note}</p>
                      </div>
                    ))}
                    {want("Posts") && d.posts.map((p) => (
                      <Link key={p.slug} href={`/blog/${p.slug}`} className="row-link block py-1.5 leading-snug">
                        <span className="row-title text-lg font-bold">{p.title}</span> <span className="text-muted-foreground">post</span>
                      </Link>
                    ))}
                    {want("Merges") && d.merges.length > 0 && <Merges merges={d.merges} />}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </>
  );
}
