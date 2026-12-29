"use client";

import Link from "next/link";
import { useState } from "react";
import type { Check, Claim } from "@/data/claims";

type Line = { ok: boolean; text: string; href?: string };
type Result = "asking" | Line[];

const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

async function get(url: string) {
  const r = await fetch(url);
  if (r.status === 403 || r.status === 429) throw new Error("GitHub limits how many questions one address can ask. Try again in a minute.");
  if (!r.ok) throw new Error(`The answer was an error (${r.status}).`);
  return r.json();
}

/** Puts one question to GitHub or npm, from the visitor's own browser. */
async function ask(c: Check): Promise<Line> {
  if (c.ask === "count") {
    const { total_count: n } = await get(`https://api.github.com/search/issues?per_page=1&q=${encodeURIComponent(c.q)}`);
    return { ok: n >= c.least, text: `GitHub counts ${n} ${c.what}` };
  }
  if (c.ask === "pull") {
    const p = await get(`https://api.github.com/repos/${c.repo}/pulls/${c.number}`);
    const name = `${c.repo.split("/")[1]} #${c.number}`;
    return { ok: p.merged, text: p.merged ? `${name} was merged on ${day(p.merged_at)}` : `${name} is ${p.state}`, href: p.html_url };
  }
  if (c.ask === "commit") {
    const { commit, html_url } = await get(`https://api.github.com/repos/${c.repo}/commits/${c.sha}`);
    return { ok: commit.author.name === "Shaswat Raj", text: `Commit ${c.sha.slice(0, 7)} by ${commit.author.name}, ${day(commit.author.date)}`, href: html_url };
  }
  const { total } = await get(`https://registry.npmjs.org/-/v1/search?size=1&text=maintainer:${c.maintainer}`);
  return { ok: total >= c.least, text: `npm counts ${total} packages` };
}

const LAMP = { idle: "Not checked yet", asking: "Checking", yes: "Confirmed", no: "Not confirmed", word: "My own numbers" } as const;

export function Lamps({ state }: { state: keyof typeof LAMP }) {
  const lit = state === "no" ? 0 : state === "asking" || state === "word" ? 1 : state === "yes" ? 2 : -1;
  return (
    <span className="lamps" data-state={state} aria-hidden="true">
      {[0, 1, 2].map((i) => <i key={i} data-lit={i === lit || undefined} />)}
    </span>
  );
}

/**
 * Every claim with a traffic light. Public ones can be checked on the spot:
 * the browser asks GitHub or npm directly and shows what comes back.
 */
export function ProofList({ claims }: { claims: Claim[] }) {
  const [results, setResults] = useState<Record<string, Result>>({});
  const [busy, setBusy] = useState(false);
  const checkable = claims.filter((c) => c.checks);

  const check = async (c: Claim) => {
    setResults((r) => ({ ...r, [c.figure]: "asking" }));
    const lines = await Promise.all(c.checks!.map((q) => ask(q).catch((e: Error): Line => ({
      ok: false, text: e.name === "TypeError" ? "No answer. You may be offline, or something is blocking the request." : e.message,
    }))));
    setResults((r) => ({ ...r, [c.figure]: lines }));
    return lines.every((l) => l.ok);
  };
  const all = async () => {
    setBusy(true);
    for (const c of checkable) await check(c);
    setBusy(false);
  };

  const done = checkable.filter((c) => Array.isArray(results[c.figure]));
  const green = done.filter((c) => (results[c.figure] as Line[]).every((l) => l.ok)).length;

  return (
    <>
      <div className="proof-bar">
        <button type="button" className="btn btn-solid" onClick={all} disabled={busy}>
          {busy ? "Checking" : done.length ? "Check them again" : `Check all ${checkable.length} now`}
        </button>
        <p role="status">
          {done.length ? `${green} of ${checkable.length} confirmed${done.length < checkable.length ? " so far" : ""}.` : "Your browser asks GitHub and npm directly. Nothing goes through me."}
        </p>
      </div>

      <ol className="proof">
        {claims.map((c) => {
          const r = results[c.figure];
          const state = !c.checks ? (c.kind === "self-reported" ? "word" : "idle") : r === "asking" ? "asking" : r ? (r.every((l) => l.ok) ? "yes" : "no") : "idle";
          return (
            <li key={c.figure} className="proof-row">
              <p className="pave pave-mixed proof-figure" data-long={c.figure.length > 7 || undefined}>{c.figure}</p>
              <div className="min-w-0">
                <h2 className="max-w-[34ch] text-[length:clamp(1.3rem,1.1rem+0.7vw,1.7rem)] leading-tight">{c.claim}</h2>
                {c.note && <p className="mt-2 max-w-measure text-muted-foreground">{c.note}</p>}
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
                  {c.sources.map((s) => s.url.startsWith("/")
                    ? <Link key={s.url} href={s.url} className="a-link">{s.label}</Link>
                    : <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="a-link">{s.label}</a>)}
                </p>
              </div>
              <div className="proof-light">
                <Lamps state={state} />
                <div className="min-w-0">
                  <p className="font-bold">{state === "idle" && !c.checks ? "Public, see the links" : LAMP[state]}</p>
                  <div aria-live="polite">
                    {Array.isArray(r) && r.map((l) => (
                      <p key={l.text} className="mt-1 text-[0.9375rem] leading-snug">{l.href ? <a href={l.href} target="_blank" rel="noopener noreferrer" className="a-link">{l.text}</a> : l.text}</p>
                    ))}
                  </div>
                  {state === "word" && <p className="mt-1 text-[0.9375rem] leading-snug text-muted-foreground">The links show the source, but the data behind it is mine.</p>}
                  {c.checks && !r && <button type="button" className="proof-ask" onClick={() => check(c)}>Check now<span className="sr-only">: {c.claim}</span></button>}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
