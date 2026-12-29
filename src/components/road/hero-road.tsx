"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { HORIZON, VIEW, place, project, roadPaths, type View } from "@/lib/road";
import { roadside } from "@/data/roadside";
import { Board, Lamp, Rider, Skyline } from "@/components/road/parts";
import { pickProduct } from "@/lib/pick-product";

const SPEED = 5.2; // road units per second
const LOOP = 72;
const START: View = { dist: 3.4, cam: 0 };
const RIDER = { x: 1.15, z: 2.75 };

// Boards alternate sides, one every nine units, with lamps between them.
const items = [
  ...roadside.map((s, i) => ({ kind: "board" as const, key: s.id, sign: s, x: i % 2 ? -4.5 : 4.5, start: 6 + i * 9 })),
  ...Array.from({ length: 8 }, (_, i) => ({ kind: "lamp" as const, key: `lamp${i}`, side: (i % 2 ? 1 : -1) as -1 | 1, x: i % 2 ? 3.1 : -3.1, start: 1.5 + i * 9 })),
].sort((a, b) => place(b.x, b.start, LOOP, START).z - place(a.x, a.start, LOOP, START).z);

const STARS = "M90 60h2M210 130h2M330 40h3M470 96h2M610 30h2M700 150h2M860 52h3M990 118h2M1130 34h2M1260 90h3M1390 48h2M1500 140h2M150 200h2M540 210h2M1080 214h2M1340 200h2";

const riderTransform = (x: number, lean: number) => {
  const p = project(x, RIDER.z, START);
  return `translate(${(VIEW.w / 2 + (x * p.s)).toFixed(1)} ${p.y.toFixed(1)}) rotate(${lean.toFixed(2)}) scale(${(p.s / 100).toFixed(3)})`;
};

/**
 * Night road behind the hero. The server draws the first frame; the browser
 * moves it. The pointer steers. It stops when it is off screen, when the
 * visitor asks for reduced motion, and when they press pause.
 */
export function HeroRoad() {
  const svg = useRef<SVGSVGElement>(null);
  const paused = useRef(false);
  const kick = useRef<() => void>(() => {});
  const [stopped, setStopped] = useState(false);
  const first = roadPaths(START);

  useEffect(() => {
    const root = svg.current;
    const area = root?.closest("section");
    if (!root || !area) return;
    const q = (name: string) => root.querySelector<SVGElement>(`[data-road="${name}"]`)!;
    const parts = { surface: q("surface"), left: q("left"), right: q("right"), dashes: q("dashes"), rider: q("rider"), town: q("town"), side: q("side") };
    const placed = items.map((it) => ({ ...it, el: root.querySelector<SVGGElement>(`[data-item="${it.key}"]`)!, z: place(it.x, it.start, LOOP, START).z }));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const view = { ...START };
    let target = 0, seen = true, raf = 0, last = 0;

    const draw = () => {
      const p = roadPaths(view);
      parts.surface.setAttribute("d", p.surface);
      parts.left.setAttribute("d", p.left);
      parts.right.setAttribute("d", p.right);
      parts.dashes.setAttribute("d", p.dashes);
      parts.town.setAttribute("transform", `translate(${(-view.cam * 16 + 60 * Math.sin(view.dist / 47)).toFixed(1)} 0)`);
      for (const it of placed) {
        const at = place(it.x, it.start, LOOP, view);
        if (at.z > it.z + 20) parts.side.prepend(it.el); // gone past: now the farthest, so draw it first
        it.z = at.z;
        it.el.setAttribute("transform", at.transform);
        it.el.setAttribute("opacity", String(at.opacity));
      }
    };
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const drift = target - view.cam;
      view.cam += drift * Math.min(1, dt * 2.6);
      view.dist += SPEED * dt;
      parts.rider.setAttribute("transform", riderTransform(RIDER.x + view.cam * 0.35, Math.max(-16, Math.min(16, drift * 13))));
      draw();
      go();
    };
    const go = () => {
      if (!raf && seen && !paused.current && !calm.matches && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const halt = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
    const sync = () => { halt(); go(); };
    kick.current = sync;

    const steer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = area.getBoundingClientRect();
      target = ((e.clientX - r.left) / r.width - 0.5) * 2.2;
    };
    const centre = () => { target = 0; };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); });
    io.observe(root);
    area.addEventListener("pointermove", steer);
    area.addEventListener("pointerleave", centre);
    calm.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      halt();
      io.disconnect();
      area.removeEventListener("pointermove", steer);
      area.removeEventListener("pointerleave", centre);
      calm.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <>
      <svg ref={svg} viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} preserveAspectRatio="xMidYMax slice" className="hero-road" aria-hidden="true">
        <path d={STARS} stroke="#cfe0f2" strokeWidth={2} strokeLinecap="round" opacity={0.7} />
        <g data-road="town"><Skyline /></g>
        <rect x={-10} y={HORIZON} width={VIEW.w + 20} height={VIEW.h - HORIZON} fill="#0d1a17" />
        <path data-road="surface" d={first.surface} fill="#262c34" />
        <path data-road="left" d={first.left} fill="#eef2f5" />
        <path data-road="right" d={first.right} fill="#eef2f5" />
        <path data-road="dashes" d={first.dashes} fill="#ffc814" />
        <g data-road="side">
          {items.map((it) => {
            const at = place(it.x, it.start, LOOP, START);
            return it.kind === "board" ? (
              <g key={it.key} data-item={it.key} transform={at.transform} opacity={at.opacity} className="cursor-pointer" onClick={() => pickProduct(it.key, true)}>
                <Board {...it.sign} />
              </g>
            ) : (
              <g key={it.key} data-item={it.key} transform={at.transform} opacity={at.opacity}><Lamp side={it.side} /></g>
            );
          })}
        </g>
        <g data-road="rider" transform={riderTransform(RIDER.x, 0)}><Rider /></g>
      </svg>
      <button
        type="button"
        className="hero-pause"
        aria-pressed={stopped}
        onClick={() => { paused.current = !stopped; setStopped(!stopped); kick.current(); }}
      >
        {stopped ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        <span>{stopped ? "Play road" : "Pause road"}</span>
      </button>
    </>
  );
}
