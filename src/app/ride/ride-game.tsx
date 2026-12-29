"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { HALF_ROAD, type Prop, type Road } from "@/lib/road3d-size";

const LANES = [-2.2, 0, 2.2];
const ROW = 17; // metres between rows
const BEST = "ride-best";
const HIT = { ahead: 0.9, across: 0.95 }; // how close counts as touching, in metres

type Phase = "ready" | "riding" | "paused" | "over";
interface Thing extends Prop { x: number; at: number; live: boolean; taken: number }

/** Dodge the bugs, collect the merges. Three helmets, then it's over. */
export function RideGame() {
  const root = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [result, setResult] = useState({ metres: 0, merged: 0, best: 0 });
  const [lives, setLives] = useState(3);
  const [load, setLoad] = useState<"loading" | "ready" | "failed">("loading");
  const phaseRef = useRef<Phase>("ready");
  const press = useRef({ left: false, right: false });
  const api = useRef<{ start: () => void; resume: () => void; pause: () => void }>(null);
  const button = useRef<HTMLButtonElement>(null);

  const go = useCallback((p: Phase) => { phaseRef.current = p; setPhase(p); }, []);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends Element>(name: string) => el.querySelector<T>(name)!;
    const canvas = q<HTMLCanvasElement>("canvas");
    const out = { metres: q<HTMLElement>("[data-hud=metres]"), merged: q<HTMLElement>("[data-hud=merged]") };
    const s = { dist: 0, x: 0, lean: 0, wheelie: 0 };
    const things: Thing[] = [];
    let road: Road | null = null, gone = false;
    let nextRow = 0, merged = 0, left = 3, safeUntil = 0, raf = 0, last = 0;

    const spawn = (at: number) => {
      const open = Math.floor(Math.random() * 3); // one lane is always clear
      LANES.forEach((lane, i) => {
        const kind = i === open ? "merge" : "bug";
        if (i === open ? Math.random() > 0.45 : Math.random() > 0.34 + Math.min(0.4, at / 3200)) return;
        const t = things.find((n) => !n.live && !n.taken && n.kind === kind);
        if (t) Object.assign(t, { live: true, x: lane, at });
      });
    };

    const draw = (dt = 0) => {
      if (!road) return;
      for (const t of things) {
        const ahead = t.at - s.dist;
        if (t.live && ahead < -8) t.live = false;
        if (t.taken) t.taken = Math.max(0, t.taken - dt * 3.2); // a collected sign flies up and shrinks
        const o = t.object;
        o.visible = t.live || t.taken > 0;
        if (!o.visible) continue;
        o.position.set(t.taken ? 1.2 : ahead, t.taken ? (1 - t.taken) * 2.2 : 0, t.x);
        if (t.kind === "merge") { o.scale.setScalar(t.taken || 1); o.rotation.y = t.taken * 5; }
        else o.rotation.y = Math.sin(s.dist * 0.5 + t.at) * 0.12;
      }
      road.show(performance.now() > safeUntil || Math.floor(performance.now() / 90) % 2 === 0);
      road.draw(s);
    };

    const finish = () => {
      const metres = Math.round(s.dist);
      let best = metres;
      try { best = Math.max(metres, Number(localStorage.getItem(BEST)) || 0); localStorage.setItem(BEST, String(best)); } catch {}
      setResult({ metres, merged, best });
      safeUntil = 0;
      draw();
      go("over");
    };

    const tick = (now: number) => {
      raf = 0;
      if (phaseRef.current !== "riding") return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const want = Number(press.current.right) - Number(press.current.left);
      s.x = Math.max(-HALF_ROAD + 0.6, Math.min(HALF_ROAD - 0.6, s.x + want * 6.6 * dt));
      s.lean += (want * 0.42 - s.lean) * Math.min(1, dt * 9);
      s.dist += Math.min(44, 16 + s.dist / 70) * dt;
      while (nextRow < s.dist + 110) { spawn(nextRow); nextRow += ROW + Math.random() * 7; }
      for (const t of things) {
        if (!t.live || Math.abs(t.at - s.dist) > HIT.ahead || Math.abs(t.x - s.x) > HIT.across) continue;
        if (t.kind === "merge") {
          t.live = false; t.taken = 1;
          out.merged.textContent = String(++merged);
        } else if (now > safeUntil) {
          t.live = false; safeUntil = now + 1100; setLives(--left);
        }
      }
      out.metres.textContent = String(Math.round(s.dist));
      draw(dt);
      if (left <= 0) return finish();
      raf = requestAnimationFrame(tick);
    };

    const fit = () => {
      if (!road) return;
      road.resize(el.clientWidth, el.clientHeight, 0);
      draw();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    (async () => {
      try {
        const { createRoad } = await import("@/lib/road3d");
        const made = await createRoad(canvas, "chase");
        if (gone) return made.dispose();
        road = made;
        for (const kind of [...Array(12).fill("bug"), ...Array(8).fill("merge")] as Prop["kind"][]) things.push({ ...made.makeProp(kind)!, x: 0, at: 0, live: false, taken: 0 });
        fit();
        setLoad("ready");
      } catch {
        if (!gone) setLoad("failed");
      }
    })();

    const run = () => { cancelAnimationFrame(raf); last = 0; go("riding"); raf = requestAnimationFrame(tick); };
    api.current = {
      start: () => {
        Object.assign(s, { dist: 0, x: 0, lean: 0 }); nextRow = 55; merged = 0; left = 3; safeUntil = 0;
        things.forEach((t) => { t.live = false; t.taken = 0; });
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
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      road?.dispose();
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

  return (
    <section ref={root} className="hero ride -mb-24" aria-labelledby="ride-h">
      <div className="hero-road" data-live={load === "ready" || undefined} aria-hidden="true"><canvas /></div>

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
                  : load === "failed" ? "The road is drawn with WebGL, and this browser has it turned off or couldn't load it." : "Dodge the bugs and collect the green merge signs. You have three helmets. Steer with the arrow keys, A and D, or the buttons on screen."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button ref={button} type="button" className="btn btn-solid" disabled={load !== "ready"} onClick={() => (phase === "paused" ? api.current?.resume() : api.current?.start())}>
                  {phase === "over" ? "Ride again" : phase === "paused" ? "Keep riding" : load === "loading" ? "Loading" : "Start"}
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
