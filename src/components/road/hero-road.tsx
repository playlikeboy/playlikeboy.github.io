"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { pickProduct } from "@/lib/pick-product";
import type { Road } from "@/lib/road3d-size";

const SPEED = 13; // metres per second
const REST = 0.62; // camera angle: 0 is side on, higher is more from the front

/**
 * The night road under the hero signs, in 3D. The server sends a picture of
 * the first frame; the browser swaps in the live scene once the page is idle.
 * The pointer steers the bike and swings the camera, a click on a board opens
 * that product, and a click on the road pulls a wheelie. It stops when it is
 * off screen, when the tab is hidden and when the visitor presses pause, and
 * it never starts under reduced motion.
 */
export function HeroRoad() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const kick = useRef<() => void>(() => {});
  const [stopped, setStopped] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const area = el.closest("section")!;
    const signs = area.querySelector<HTMLElement>(".hero-in")!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let road: Road | null = null;
    let gone = false, seen = true, raf = 0, last = 0;
    let steer = 0, wheelieUntil = 0, spin = 0, hover: { x: number; y: number } | null = null;
    const s = { dist: 4.5, x: 0, lean: 0, wheelie: 0 }; // starts with no board behind the rider
    let angle = REST;

    const size = () => {
      if (!road) return;
      const box = area.getBoundingClientRect();
      const top = [...signs.children].reduce((n, c) => Math.max(n, c.getBoundingClientRect().bottom - box.top), 0);
      road.resize(box.width, box.height, top);
      road.draw(s);
    };
    const tick = (now: number) => {
      raf = 0;
      if (!road) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      s.dist += SPEED * dt;
      const drift = steer * 1.15 - s.x;
      s.x += drift * Math.min(1, dt * 2.4);
      s.lean += (Math.max(-0.42, Math.min(0.42, drift * 0.5)) - s.lean) * Math.min(1, dt * 7);
      angle += (REST - steer * 0.42 - angle) * Math.min(1, dt * 1.8);
      road.look(angle);
      // A spring, so the front wheel comes down with a little weight.
      spin += ((now < wheelieUntil ? 0.46 : 0) - s.wheelie) * 60 * dt - spin * 9 * dt;
      s.wheelie = Math.max(0, s.wheelie + spin * dt);
      road.draw(s);
      if (hover) area.style.cursor = road.boardAt(hover.x, hover.y) ? "pointer" : "";
      go();
    };
    const go = () => {
      if (!raf && road && seen && !paused.current && !calm.matches && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const sync = () => { cancelAnimationFrame(raf); raf = 0; last = 0; go(); };
    kick.current = sync;

    const start = async () => {
      if (gone || road || calm.matches) return;
      try {
        const { createRoad } = await import("@/lib/road3d");
        const made = await createRoad(el, "side");
        if (gone) return made.dispose();
        road = made;
        size();
        setLive(true);
        sync();
      } catch {
        // No WebGL, or a file didn't load: the picture stays.
      }
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 400);

    const where = (e: MouseEvent) => {
      const r = area.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    };
    const onRoad = (e: MouseEvent) => !(e.target as Element).closest(".gantry, a, button");
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const p = where(e);
      steer = (p.x - 0.5) * 2;
      hover = onRoad(e) ? p : null;
      if (!hover) area.style.cursor = "";
    };
    const leave = () => { steer = 0; hover = null; area.style.cursor = ""; };
    const click = (e: MouseEvent) => {
      if (!road || !onRoad(e)) return;
      const p = where(e), id = road.boardAt(p.x, p.y);
      if (id) pickProduct(id, true);
      else wheelieUntil = performance.now() + 750;
    };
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
      road?.dispose();
    };
  }, []);

  return (
    <>
      <div className="hero-road" data-live={live || undefined} aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      {live && (
        <button
          type="button"
          className="hero-pause"
          aria-pressed={stopped}
          onClick={() => { paused.current = !stopped; setStopped(!stopped); kick.current(); }}
        >
          {stopped ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          <span>{stopped ? "Play road" : "Pause road"}</span>
        </button>
      )}
    </>
  );
}
