"use client";

import { useEffect, useState } from "react";
import { Lamps } from "@/components/proof-list";

const SUMMARY_URL =
  "https://raw.githubusercontent.com/playlikeboy/playlikeboy.github.io/status/summary.json";

interface SiteSummary {
  name: string;
  url: string;
  current: { status: number; ok: boolean; ms: number; at?: string };
  uptime30d: number | null;
  checks: number;
  avgMs: number;
}

export function StatusClient() {
  const [data, setData] = useState<{ updated: string; sites: SiteSummary[] } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(SUMMARY_URL, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setData)
      .catch(() => setFailed(true));
  }, []);

  if (failed) {
    return (
      <p className="text-muted-foreground">
        The results didn&apos;t load. They are kept on the status branch, linked above.
      </p>
    );
  }
  if (!data) return <p className="text-muted-foreground">Loading the latest checks…</p>;

  return (
    <>
      <p className="meta">
        <b>Last check:</b> {new Date(data.updated).toUTCString()}
      </p>
      <ul className="mt-6 border-t border-border">
        {data.sites.map((s) => (
          <li key={s.url} className="flex flex-wrap items-center gap-x-5 gap-y-1 border-b border-border py-6 sm:flex-nowrap sm:gap-8">
            <Lamps state={s.current.ok ? "yes" : "no"} />
            <div className="min-w-0 flex-1">
              <h2 className={`pave text-[length:var(--pave-1)] !leading-[1.2]${s.name === "RUXs" ? " pave-mixed" : ""}`}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="decoration-2 underline-offset-8 hover:underline">{s.name}</a>
              </h2>
              <p className="text-lg text-muted-foreground">
                {s.current.ok ? `Up, answered in ${s.current.ms} ms` : `Down (${s.current.status || "no answer"})`}
              </p>
            </div>
            <p className="text-lg tabular-nums leading-snug max-sm:basis-full max-sm:pl-[3.4rem] sm:text-right">
              <b>{s.uptime30d === null ? "No data" : `${s.uptime30d}% up`}</b>
              <span className="text-[0.9375rem] text-muted-foreground max-sm:ml-2 sm:block">over {s.checks} checks</span>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
