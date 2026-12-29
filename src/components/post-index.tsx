"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DatePlate } from "@/components/date-plate";
import { shortDate } from "@/lib/dates";
import type { PostEntry } from "@/data/blog";

const ALL = "Everything";

/** All posts by year, with a search box and topic buttons. The full list is in the page without JavaScript. */
export function PostIndex({ posts }: { posts: PostEntry[] }) {
  const [topic, setTopic] = useState(ALL);
  const [query, setQuery] = useState("");
  const topics = useMemo(() => {
    const n = new Map<string, number>();
    posts.forEach((p) => p.topics.forEach((t) => n.set(t, (n.get(t) ?? 0) + 1)));
    return [[ALL, posts.length] as const, ...[...n].sort((a, b) => b[1] - a[1])];
  }, [posts]);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const shown = posts.filter(
    (p) => (topic === ALL || p.topics.includes(topic)) && words.every((w) => `${p.title} ${p.summary} ${p.topics.join(" ")}`.toLowerCase().includes(w)),
  );
  const years = [...new Set(shown.map((p) => p.publishedAt.slice(0, 4)))];

  return (
    <>
      <div className="grid gap-4">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search posts</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts: docker, mirror, SketchFlow"
            className="h-[3.25rem] w-full rounded-[10px] border-2 border-input bg-background pl-12 pr-4 pt-0.5 placeholder:text-muted-foreground"
          />
        </label>
        <div role="group" aria-label="Topic" className="flex flex-wrap gap-2">
          {topics.map(([t, n]) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)} className="chip">
              {t} <span className="tabular-nums opacity-75">{n}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} posts</p>

      {shown.length === 0 && (
        <p className="mt-10 text-lg">
          No post matches. <button type="button" className="a-link font-semibold" onClick={() => { setQuery(""); setTopic(ALL); }}>Show everything</button>
        </p>
      )}
      {years.map((y) => (
        <section key={y} className="mt-12" aria-labelledby={`y${y}`}>
          <h2 id={`y${y}`} className="text-[length:var(--step-2)] tabular-nums">{y}</h2>
          <ul className="mt-4 border-t-2 border-foreground">
            {shown.filter((p) => p.publishedAt.startsWith(y)).map((p) => (
              <li key={p.slug} className="border-b border-border">
                <Link href={`/blog/${p.slug}`} className="row-link post-row">
                  <DatePlate date={p.publishedAt} />
                  <span className="min-w-0">
                    <span className="row-title block text-[1.35rem] font-extrabold leading-tight tracking-tight sm:text-2xl">{p.title}</span>
                    <span className="mt-1.5 block max-w-measure leading-snug text-muted-foreground">{p.summary}</span>
                    <span className="mt-2 block text-[0.9375rem] text-muted-foreground">
                      {p.topics.join(", ")}. {p.minutes} min read{p.mergedAt ? `. Fix merged ${shortDate(p.mergedAt)}` : ""}{p.source ? ". First on Dev.to" : ""}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
