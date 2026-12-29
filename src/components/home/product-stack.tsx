"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { Logo } from "@/components/logos";
import { Ext, Shot } from "@/components/sign";
import type { StageItem } from "@/data/stage";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * One product per screen. Each panel sticks while the next slides over it, and
 * its screenshot tips upright as it arrives. Without JavaScript, or with
 * reduced motion, they are plain full-width panels one after another.
 */
export function ProductStack({ items }: { items: StageItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panes = [...root.current!.children] as HTMLElement[];
    let raf = 0;
    const set = () => {
      raf = 0;
      const h = window.innerHeight, tops = panes.map((p) => p.getBoundingClientRect().top);
      panes.forEach((p, i) => {
        p.style.setProperty("--in", clamp(1 - tops[i] / h).toFixed(4));
        p.style.setProperty("--out", (i + 1 < panes.length ? clamp(1 - tops[i + 1] / h) : 0).toFixed(4));
      });
    };
    const queue = () => { raf ||= requestAnimationFrame(set); };
    root.current!.dataset.live = "";
    set();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);

  return (
    <div ref={root} className="stack">
      {items.map(({ id, v, bg, glow, ink }) => (
        <article key={id} id={`product-${id}`} className="pane" data-ink={ink} style={{ "--panel": bg, "--glow": glow } as CSSProperties}>
          <div className="pane-in">
            <div className="shell pane-grid">
              <h3 className="pave pane-name">{v.name.split(":")[0]}</h3>
              <div className="pane-copy">
                <div data-motion="" className="pane-logo"><Logo name={id} /></div>
                <p className="max-w-[24ch] text-[length:clamp(1.35rem,1rem+1.2vw,2.1rem)] font-bold leading-[1.15] tracking-tight">{v.line}</p>
                <p className="pane-body mt-4 max-w-[46ch] text-[1.0625rem] leading-relaxed">{v.body}</p>
                <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
                  <Ext href={v.live} className="btn pane-btn">{id === "raj" ? "Play it in your browser" : `Open ${v.live.replace("https://", "")}`}</Ext>
                  <Link href={v.study} className="a-link">Case study</Link>
                  {v.code && <Ext href={v.code}>Code</Ext>}
                  {v.source && <Ext href={v.source.href}>{v.source.label}</Ext>}
                </p>
              </div>
              <Link href={v.study} tabIndex={-1} aria-hidden="true" className="pane-shot">
                <Shot shot={v.shot} sizes="(min-width: 1024px) 900px, 100vw" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
