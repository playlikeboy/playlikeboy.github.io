"use client";

import { useEffect, useState } from "react";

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
        No check results yet. The first run of the uptime workflow creates them.
      </p>
    );
  }
  if (!data) return <p className="text-muted-foreground">Loading the latest checks…</p>;

  return (
    <>
      <p className="meta">
        <b>Last check:</b> {new Date(data.updated).toUTCString()}
      </p>
      <ul className="mt-3 divide-y divide-border border-y border-border">
        {data.sites.map((s) => (
          <li key={s.url} className="flex items-center justify-between gap-4 py-4">
            <div className="min-w-0">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-xl font-bold decoration-2 underline-offset-4 hover:underline">
                {s.name}
              </a>
              <p className="text-[0.9375rem] tabular-nums text-muted-foreground">
                {s.uptime30d !== null ? `${s.uptime30d}% up over ${s.checks} checks` : "no data"}, averaging {s.avgMs} ms
              </p>
            </div>
            <span className={`state ${s.current.ok ? "state-go" : "bg-destructive text-destructive-foreground"}`}>
              {s.current.ok ? "Up" : `Down (${s.current.status || "no response"})`}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
