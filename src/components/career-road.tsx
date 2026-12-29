"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { BikeSide } from "@/components/pictogram";

export interface Stop { when: string; what: string; detail: string; link?: ReactNode }

// Five stops, each at the middle of its column. Even stops sit low, odd stops high.
const PATH = "M0 118C70 118 90 150 150 150S280 50 360 50S500 150 600 150S740 50 840 50S980 150 1050 150S1150 96 1200 96";

/** A winding road that is drawn, and ridden, as you scroll past. Upright on phones. */
export function CareerRoad({ stops }: { stops: Stop[] }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const path = el.querySelector<SVGPathElement>("[data-ride]")!;
    const wide = el.querySelector<SVGGElement>("[data-bike]")!;
    const total = path.getTotalLength();
    let raf = 0;
    const set = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), h = window.innerHeight;
      const p = Math.min(1, Math.max(0, (h * 0.82 - r.top) / (r.height + h * 0.32)));
      el.style.setProperty("--ride", String(p));
      const at = path.getPointAtLength(p * total), next = path.getPointAtLength(Math.min(total, p * total + 4)), prev = path.getPointAtLength(Math.max(0, p * total - 4));
      const angle = (Math.atan2(next.y - prev.y, next.x - prev.x) * 180) / Math.PI;
      wide.setAttribute("transform", `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
    };
    const queue = () => { raf ||= requestAnimationFrame(set); };
    el.dataset.live = "";
    set();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);

  return (
    <div ref={root} className="career">
      <svg viewBox="0 -30 1200 220" className="career-wide" aria-hidden="true">
        <path d={PATH} fill="none" stroke="#3a424c" strokeWidth={44} />
        <path d={PATH} fill="none" stroke="#e9eef2" strokeWidth={36} opacity={0.12} />
        <path d={PATH} fill="none" stroke="#59636f" strokeWidth={3.5} strokeDasharray="22 17" />
        <path data-ride="" className="career-done" d={PATH} pathLength={1} fill="none" stroke="#ffc814" strokeWidth={5} />
        {[150, 360, 600, 840, 1050].map((x, i) => <circle key={x} cx={x} cy={i % 2 ? 50 : 150} r={11} fill="#ffc814" stroke="#1a1f25" strokeWidth={5} />)}
        <g data-bike="" transform="translate(1200 96)"><g transform="translate(-34 -58) scale(1.42)"><BikeSideInline /></g></g>
      </svg>
      <div className="career-tall" aria-hidden="true"><span className="career-tall-bike"><BikeSide /></span></div>
      <ol className="career-stops">
        {stops.map((s) => (
          <li key={s.when}>
            <p className="text-3xl font-extrabold leading-none tracking-tight text-sign-yellow">{s.when}</p>
            <h3 className="mt-2.5 text-lg">{s.link ?? s.what}</h3>
            <p className="mt-1.5 max-w-[34ch] text-muted-foreground">{s.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

const BikeSideInline = () => <svg width="48" height="34" overflow="visible"><BikeSide className="[--jacket:#4d6480]" /></svg>;
