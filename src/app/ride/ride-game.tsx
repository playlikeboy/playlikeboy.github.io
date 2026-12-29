"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { HALF_ROAD, HORIZON, VIEW, place, project, roadPaths } from "@/lib/road";
import { roadside } from "@/data/roadside";
import { Board, Lamp, Rider, Skyline } from "@/components/road/parts";

const LOOP = 72;
const RIDER_Z = 2.4;
const LANES = [-1.6, 0, 1.6];
const POOL = 16;
const ROW = 8.5; // road units between rows of bugs
const BEST = "ride-best";
const START = { dist: 0, cam: 0 };

const scenery = [
  ...roadside.map((s, i) => ({ key: s.id, sign: s, side: 0 as const, x: i % 2 ? -4.6 : 4.6, start: 7 + i * 9 })),
  ...Array.from({ length: 8 }, (_, i) => ({ key: `lamp${i}`, sign: null, side: (i % 2 ? 1 : -1) as -1 | 1, x: i % 2 ? 3.1 : -3.1, start: 2.5 + i * 9 })),
];

type Phase = "ready" | "riding" | "paused" | "over";
interface Thing { kind: "bug" | "merge"; x: number; at: number; live: boolean; el: SVGGElement }

function Beetle() {
  return (
    <>
      <ellipse cx={0} cy={0} rx={52} ry={9} fill="#000" opacity={0.4} />
      <path d="M-30 -22L-56 -34M-32 -12L-58 -8M30 -22L56 -34M32 -12L58 -8M-12 -52L-24 -72M12 -52L24 -72" stroke="#e5392b" strokeWidth={7} strokeLinecap="round" />
      <path d="M-40 -4Q-42 -46 0 -48Q42 -46 40 -4Z" fill="#e5392b" />
      <path d="M0 -48V-4" stroke="#7d140d" strokeWidth={5} />
      <circle cx={-20} cy={-24} r={6.5} fill="#7d140d" /><circle cx={20} cy={-24} r={6.5} fill="#7d140d" />
      <circle cx={0} cy={-50} r={14} fill="#1a0c0a" />
    </>
  );
}

function MergeSign() {
  return (
    <>
      <ellipse cx={0} cy={0} rx={34} ry={7} fill="#000" opacity={0.4} />
      <rect x={-34} y={-92} width={68} height={68} rx={11} fill="#0a7a52" stroke="#fff" strokeWidth={5} />
      <path d="M0 -34V-74M0 -52C0 -60 -16 -58 -17 -70" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
      <path d="M0 -84L11 -68H-11Z" fill="#fff" />
    </>
  );
}

/** Dodge the bugs, collect the merges. Three helmets, then it's over. */
export function RideGame() {
  const root = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [result, setResult] = useState({ metres: 0, merged: 0, best: 0 });
  const [lives, setLives] = useState(3);
  const phaseRef = useRef<Phase>("ready");
  const press = useRef({ left: false, right: false });
  const api = useRef<{ start: () => void; resume: () => void; pause: () => void }>(null);
  const button = useRef<HTMLButtonElement>(null);

  const go = useCallback((p: Phase) => { phaseRef.current = p; setPhase(p); }, []);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const road = { surface: q("[data-r=surface]"), left: q("[data-r=left]"), right: q("[data-r=right]"), dashes: q("[data-r=dashes]"), town: q("[data-r=town]") };
    const rider = q<SVGGElement>("[data-r=rider]"), riderArt = q<SVGGElement>("[data-r=rider] > g");
    const out = { metres: q<HTMLElement>("[data-hud=metres]"), merged: q<HTMLElement>("[data-hud=merged]") };
    const side = scenery.map((s) => ({ ...s, el: q<SVGGElement>(`[data-s="${s.key}"]`) }));
    const things: Thing[] = [...el.querySelectorAll<SVGGElement>("[data-thing]")].map((n) => ({ kind: n.dataset.thing as Thing["kind"], x: 0, at: 0, live: false, el: n }));

    let view = { ...START }, x = 0, speed = 0, nextRow = 0, merged = 0, left = 3, safeUntil = 0, raf = 0, last = 0;

    const spawn = (at: number) => {
      const open = Math.floor(Math.random() * 3); // one lane is always clear
      LANES.forEach((lane, i) => {
        const kind = i === open ? "merge" : "bug";
        if (i === open ? Math.random() > 0.45 : Math.random() > 0.34 + Math.min(0.4, at / 1600)) return;
        const t = things.find((n) => !n.live && n.kind === kind);
        if (t) { t.live = true; t.x = lane; t.at = at; t.el.removeAttribute("hidden"); t.el.parentNode!.prepend(t.el); }
      });
    };

    const draw = (lean = 0) => {
      const p = roadPaths(view);
      road.surface.setAttribute("d", p.surface); road.left.setAttribute("d", p.left); road.right.setAttribute("d", p.right); road.dashes.setAttribute("d", p.dashes);
      road.town.setAttribute("transform", `translate(${(-view.cam * 16 + 60 * Math.sin(view.dist / 47)).toFixed(1)} 0)`);
      for (const s of side) {
        const at = place(s.x, s.start, LOOP, view);
        s.el.setAttribute("transform", at.transform);
        s.el.setAttribute("opacity", String(at.opacity));
      }
      for (const t of things) {
        const z = t.at - view.dist;
        if (!t.live || z < 0.8) { t.live = false; t.el.setAttribute("visibility", "hidden"); continue; }
        const at = project(t.x, z, view);
        t.el.setAttribute("visibility", "visible");
        t.el.setAttribute("transform", `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)}) scale(${(at.s / 100).toFixed(4)})`);
      }
      const r = project(x, RIDER_Z, view);
      rider.setAttribute("transform", `translate(${r.x.toFixed(1)} ${r.y.toFixed(1)}) rotate(${lean.toFixed(1)}) scale(${(r.s / 100).toFixed(3)})`);
    };

    const finish = () => {
      const metres = Math.round(view.dist * 4);
      let best = metres;
      try { best = Math.max(metres, Number(localStorage.getItem(BEST)) || 0); localStorage.setItem(BEST, String(best)); } catch {}
      setResult({ metres, merged, best });
      go("over");
    };

    const tick = (now: number) => {
      raf = 0;
      if (phaseRef.current !== "riding") return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const want = Number(press.current.right) - Number(press.current.left);
      x = Math.max(-HALF_ROAD + 0.55, Math.min(HALF_ROAD - 0.55, x + want * 4.4 * dt));
      view.cam += (x * 0.5 - view.cam) * Math.min(1, dt * 6);
      speed = Math.min(26, 9 + view.dist / 60);
      const before = view.dist;
      view.dist += speed * dt;
      while (nextRow < view.dist + 60) { spawn(nextRow); nextRow += ROW + Math.random() * 3; }
      for (const t of things) {
        if (!t.live || t.at - before < RIDER_Z || t.at - view.dist >= RIDER_Z || Math.abs(t.x - x) > 0.72) continue;
        if (t.kind === "merge") {
          merged++; t.live = false; out.merged.textContent = String(merged);
        } else if (now > safeUntil) {
          left--; t.live = false; safeUntil = now + 1100; setLives(left);
          riderArt.removeAttribute("data-hit"); void riderArt.getBoundingClientRect(); riderArt.setAttribute("data-hit", "");
        }
      }
      out.metres.textContent = String(Math.round(view.dist * 4));
      draw(want * 13);
      if (left <= 0) return finish();
      raf = requestAnimationFrame(tick);
    };

    const run = () => { cancelAnimationFrame(raf); last = 0; go("riding"); raf = requestAnimationFrame(tick); };
    api.current = {
      start: () => {
        view = { ...START }; x = 0; nextRow = 26; merged = 0; left = 3; safeUntil = 0;
        things.forEach((t) => { t.live = false; });
        out.merged.textContent = "0"; setLives(3); run();
      },
      resume: run,
      pause: () => { if (phaseRef.current === "riding") { cancelAnimationFrame(raf); go("paused"); } },
    };

    const key = (e: KeyboardEvent) => {
      const down = e.type === "keydown";
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).tagName === "INPUT") return;
      const k = e.key.toLowerCase();
      if (k === "arrowleft" || k === "a") press.current.left = down;
      else if (k === "arrowright" || k === "d") press.current.right = down;
      else if (down && phaseRef.current === "riding" && (k === "escape" || k === "p" || k === " ")) api.current!.pause();
      else return;
      if (phaseRef.current === "riding" || k.startsWith("arrow")) e.preventDefault();
    };
    const away = () => { press.current = { left: false, right: false }; api.current!.pause(); };
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", key);
    window.addEventListener("blur", away);
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", key);
      window.removeEventListener("blur", away);
    };
  }, [go]);

  // Hand the keyboard to the card's button whenever a card is shown.
  useEffect(() => { if (phase === "over" || phase === "paused") button.current?.focus({ preventScroll: true }); }, [phase]);

  const hold = (k: "left" | "right") => ({
    onPointerDown: (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); press.current[k] = true; },
    onPointerUp: () => { press.current[k] = false; },
    onPointerCancel: () => { press.current[k] = false; },
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  });
  const first = roadPaths(START);

  return (
    <section ref={root} className="hero ride -mb-24" aria-labelledby="ride-h">
      <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} preserveAspectRatio="xMidYMax slice" className="hero-road" aria-hidden="true">
        <g data-r="town"><Skyline /></g>
        <rect x={-10} y={HORIZON} width={VIEW.w + 20} height={VIEW.h - HORIZON} fill="#0d1a17" />
        <path data-r="surface" d={first.surface} fill="#262c34" />
        <path data-r="left" d={first.left} fill="#eef2f5" />
        <path data-r="right" d={first.right} fill="#eef2f5" />
        <path data-r="dashes" d={first.dashes} fill="#ffc814" />
        {scenery.map((s) => {
          const at = place(s.x, s.start, LOOP, START);
          return <g key={s.key} data-s={s.key} transform={at.transform} opacity={at.opacity}>{s.sign ? <Board {...s.sign} /> : <Lamp side={s.side as -1 | 1} />}</g>;
        })}
        <g>
          {Array.from({ length: POOL }, (_, i) => (
            <g key={i} data-thing={i % 3 === 2 ? "merge" : "bug"} visibility="hidden">{i % 3 === 2 ? <MergeSign /> : <Beetle />}</g>
          ))}
        </g>
        <g data-r="rider" transform="translate(800 500) scale(.667)"><g><Rider /></g></g>
      </svg>

      <div className="ride-hud" aria-hidden={phase === "ready"}>
        <p className="ride-plate"><b data-hud="metres">0</b> m</p>
        <p className="ride-plate"><b data-hud="merged">0</b> merged</p>
        <p className="ride-plate ride-lives">
          <span className="sr-only">{lives} helmets left</span>
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 24 24" aria-hidden="true" opacity={i < lives ? 1 : 0.22}><path d="M2.5 13.5a9.5 9.5 0 0 1 19 0V18a2.5 2.5 0 0 1-2.500 2.500H9.500L7 17H4a1.500 1.500 0 0 1-1.500-1.500Z" fill="#ffc814" /><path d="M11.500 10.500H21.200V15.500H13.500a2 2 0 0 1-2-2Z" fill="#15191e" /></svg>
          ))}
        </p>
      </div>

      {phase === "riding" ? (
        <div className="ride-keys">
          <button type="button" className="ride-key" aria-label="Steer left" {...hold("left")}><ArrowLeft className="size-7" aria-hidden="true" /></button>
          <button type="button" className="ride-key" aria-label="Steer right" {...hold("right")}><ArrowRight className="size-7" aria-hidden="true" /></button>
        </div>
      ) : null}
      <h1 id="ride-h" className="sr-only">Ride the road</h1>
      {phase !== "riding" && (
        <div className="ride-card">
          <div className="gantry w-full max-w-md text-ink">
            <div className="px-6 pb-6 pt-7 sm:px-8 [--foreground:var(--ink)]" aria-live="polite">
              <p className="text-[length:var(--step-2)] font-extrabold leading-none tracking-tight">
                {phase === "over" ? `${result.metres} metres` : phase === "paused" ? "Paused" : "Ride the road"}
              </p>
              <p className="mt-3 leading-snug">
                {phase === "over"
                  ? `You merged ${result.merged}. ${result.metres >= result.best ? "That's your best ride." : `Your best is ${result.best} metres.`}`
                  : "Dodge the bugs and collect the green merge signs. You have three helmets. Steer with the arrow keys, A and D, or the buttons on screen."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button ref={button} type="button" className="btn btn-solid" onClick={() => (phase === "paused" ? api.current?.resume() : api.current?.start())}>
                  {phase === "over" ? "Ride again" : phase === "paused" ? "Keep riding" : "Start"}
                </button>
                <Link href="/" className="btn">{phase === "over" ? "See the products" : "Home"}</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
