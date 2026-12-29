"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import type { HeroScene, Word } from "@/lib/hero3d";

const SPEED = 15; // metres per second
const SWEEP = 9; // seconds between headlights crossing the name when nobody moves the pointer

/**
 * The opening shot. The name is a real heading; once the scene is ready its
 * letters are replaced, in the same place, by ones standing beside a wet road.
 * The pointer is a headlight on those letters and swings the camera a little.
 * It draws only while it can be seen, stops on Pause, and under reduced motion
 * it is one still frame.
 */
export function Hero({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const wake = useRef<() => void>(() => {});
  const [stopped, setStopped] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const area = root.current!, el = canvas.current!;
    const title = area.querySelector<HTMLElement>("h1")!, stand = area.querySelector<HTMLElement>(".hero-stand")!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scene: HeroScene | null = null;
    let gone = false, seen = true, raf = 0, last = 0, steer = 0, lift = 0, wheelieUntil = 0, spin = 0;
    let pointer: { x: number; y: number } | null = null;
    const s = { dist: 4, time: 3, swing: 0, rise: 0, lean: 0, drift: 0, wheelie: 0, light: { x: 0.3, y: 0.5 } };

    const size = () => {
      if (!scene) return;
      const box = area.getBoundingClientRect(), at = stand.getBoundingClientRect(), css = getComputedStyle(title);
      const tall = Number(css.getPropertyValue("--tall")) || 1;
      const words: Word[] = [...title.querySelectorAll<HTMLElement>("span")].map((w) => {
        const r = w.getBoundingClientRect(), base = w.querySelector("i")!.getBoundingClientRect().bottom - box.top;
        return { text: w.textContent!.toUpperCase(), x: r.left - box.left, base, w: r.width, h: parseFloat(css.fontSize) * 1.085 * tall };
      });
      scene.resize(box.width, box.height, words, { x: at.left - box.left + at.width / 2, ground: at.bottom - box.top, metre: at.height / 1.66 });
      scene.draw(s);
    };
    const tick = (now: number) => {
      raf = 0;
      if (!scene) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000), ease = (k: number) => 1 - Math.exp(-dt * k);
      last = now;
      s.dist += SPEED * dt;
      s.time += dt;
      const drift = steer * 0.5 - s.drift;
      s.drift += drift * ease(2.2);
      s.lean += (Math.max(-0.4, Math.min(0.4, drift * 0.8)) - s.lean) * ease(7);
      s.swing += (-steer * 0.16 - s.swing) * ease(1.7);
      s.rise += (lift * 0.35 - s.rise) * ease(1.7);
      // A headlight crosses the name by itself, or follows the pointer.
      const auto = { x: ((s.time % SWEEP) / SWEEP) * 2.4 - 0.7, y: 0.52 };
      const want = pointer ?? auto, k = pointer ? ease(9) : 1;
      if (!pointer && Math.abs(want.x - s.light.x) > 1.5) s.light.x = want.x;
      s.light.x += (want.x - s.light.x) * (pointer ? k : ease(5));
      s.light.y += (want.y - s.light.y) * (pointer ? k : ease(5));
      spin += ((now < wheelieUntil ? 0.46 : 0) - s.wheelie) * 60 * dt - spin * 9 * dt;
      s.wheelie = Math.max(0, s.wheelie + spin * dt);
      scene.draw(s);
      go();
    };
    const go = () => { if (!raf && scene && seen && !paused.current && !calm.matches && !document.hidden) raf = requestAnimationFrame(tick); };
    const sync = () => { cancelAnimationFrame(raf); raf = 0; last = 0; go(); };
    wake.current = sync;

    const start = async () => {
      if (gone || scene) return;
      try {
        const { createHero } = await import("@/lib/hero3d");
        const made = await createHero(el, getComputedStyle(title).fontFamily);
        if (gone) return made.dispose();
        scene = made;
        size();
        setLive(true);
        sync();
      } catch {
        // No WebGL, or a file didn't load: the heading and the picture stay.
      }
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1200 }) : window.setTimeout(start, 300);

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = area.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      steer = (x - 0.5) * 2;
      lift = 0.5 - y;
      pointer = { x, y };
    };
    const leave = () => { steer = lift = 0; pointer = null; };
    const click = (e: MouseEvent) => { if (!(e.target as Element).closest("a, button, p")) wheelieUntil = performance.now() + 750; };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); });
    const ro = new ResizeObserver(size);
    io.observe(area);
    ro.observe(area);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    area.addEventListener("click", click);
    calm.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number); else clearTimeout(idle as number);
      io.disconnect();
      ro.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      area.removeEventListener("click", click);
      calm.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={root} className="hero night" aria-labelledby="name" data-live={live || undefined}>
      <div className="hero-back" aria-hidden="true">
        <picture>
          <source media="(min-width: 1024px)" srcSet="/models/hero-wide.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element -- static export: files are pre-sized */}
          <img src="/models/hero-tall.webp" alt="" fetchPriority="high" />
        </picture>
        <canvas ref={canvas} />
      </div>
      <div className="shell hero-in">
        {/* The <i> marks where the letters touch the ground. */}
        <h1 id="name" className="pave hero-name"><span>Shaswat<i aria-hidden="true" /></span> <span>Raj<i aria-hidden="true" /></span></h1>
        <div className="hero-stand" aria-hidden="true" />
        <div className="hero-copy">{children}</div>
      </div>
      {live && (
        <button
          type="button"
          className="hero-pause"
          aria-pressed={stopped}
          onClick={() => { paused.current = !stopped; setStopped(!stopped); wake.current(); }}
        >
          {stopped ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          <span>{stopped ? "Play" : "Pause"}</span>
        </button>
      )}
    </section>
  );
}
