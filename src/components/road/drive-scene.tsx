"use client";

import { useEffect, useRef } from "react";
import { SCREEN_GAP, type Road, type Screen } from "@/lib/road3d-size";

const DWELL = 0.2; // share of a stop, on each side, where the bike stays parked
const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/**
 * Rides the 3D road on /projects. The page's own scroll position is the only
 * control: this reads how far down the stops you are and never moves the page.
 * Scrolling back up turns the bike round.
 */
export function DriveScene({ screens }: { screens: Screen[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const area = el.closest<HTMLElement>(".drive")!;
    const view = el.parentElement!;
    const stops = [...area.querySelectorAll<HTMLElement>(".drive-stop")];
    const rail = [...area.querySelectorAll<HTMLElement>("[data-stop]")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let road: Road | null = null;
    let gone = false, seen = false, raf = 0, last = 0, active = -1;
    let at = -1, ahead = 1, pointer = { x: 0, y: 0 };
    const s = { dist: 0, x: 0, lean: 0, wheelie: 0, riding: 0, turn: 0, odo: 0, sway: { x: 0, y: 0 } };

    /** Which stop the reader is at: 0 is the first, 1.5 is halfway from the second to the third. */
    const progress = () => clamp(-area.getBoundingClientRect().top / stops[0].offsetHeight, 0, stops.length - 1);
    const mark = () => {
      const now = Math.round(progress());
      if (now === active) return;
      active = now;
      rail.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    };

    const tick = (now: number) => {
      raf = 0;
      if (!road) return;
      const dt = Math.min(0.05, (now - (last || now - 16)) / 1000);
      last = now;
      const want = progress();
      if (at < 0) at = want;
      at += (want - at) * (1 - Math.exp(-dt * 5.5));
      if (Math.abs(want - at) < 0.0004) at = want;

      const stop = Math.floor(at), part = ease(clamp((at - stop - DWELL) / (1 - 2 * DWELL)));
      const dist = (stop + part) * SCREEN_GAP, step = dist - s.dist;
      s.dist = dist;
      s.odo += Math.abs(step);
      s.riding = ease(clamp(part / 0.3)) * (1 - ease(clamp((part - 0.68) / 0.32)));
      if (Math.abs(step) > 0.02) ahead = Math.sign(step);

      const facing = ahead > 0 ? 0 : Math.PI, swing = facing - s.turn;
      s.turn += swing * (1 - Math.exp(-dt * 4));
      s.x = (s.turn / Math.PI) * 3.4; // keep left, whichever way it is going
      s.lean += (clamp(swing * -0.35, -0.4, 0.4) - s.lean) * (1 - Math.exp(-dt * 6));
      s.sway.x += (pointer.x - s.sway.x) * (1 - Math.exp(-dt * 3));
      s.sway.y += (pointer.y - s.sway.y) * (1 - Math.exp(-dt * 3));
      road.draw(s);
      if (at !== want || Math.abs(swing) > 0.01 || Math.abs(s.lean) > 0.004 || Math.abs(pointer.x - s.sway.x) + Math.abs(pointer.y - s.sway.y) > 0.004) go();
      else last = 0;
    };
    const go = () => { if (!raf && road && seen && !document.hidden) raf = requestAnimationFrame(tick); };
    const scroll = () => { mark(); go(); };
    const size = () => {
      if (!road) return;
      road.resize(view.clientWidth, view.clientHeight, document.querySelector("header")?.clientHeight ?? 0);
      mark();
      go();
    };

    let asked = false;
    const start = async () => {
      if (asked || calm.matches) return;
      asked = true;
      try {
        const { createRoad } = await import("@/lib/road3d");
        const made = await createRoad(el, "drive", screens);
        if (gone) return made.dispose();
        road = made;
        road.onPicture(go);
        size();
        area.setAttribute("data-live", "");
      } catch {
        // No WebGL, or a file didn't load: the plain pictures stay.
      }
    };

    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); start(); } }, { rootMargin: "100% 0px" });
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; go(); });
    const ro = new ResizeObserver(size);
    near.observe(area);
    io.observe(view);
    ro.observe(view);

    const spot = (e: MouseEvent) => {
      const r = view.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    };
    const onRoad = (e: MouseEvent) => !(e.target as Element).closest(".drive-sign, a, button");
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !road) return;
      const p = spot(e);
      pointer = { x: p.x - 0.5, y: p.y - 0.5 };
      area.style.cursor = onRoad(e) && road.boardAt(p.x, p.y) ? "pointer" : "";
      go();
    };
    // A click on a big screen opens that product's case study.
    const click = (e: MouseEvent) => {
      if (!road || !onRoad(e)) return;
      const p = spot(e), id = road.boardAt(p.x, p.y);
      if (id) document.getElementById(id)?.querySelector<HTMLElement>("[data-study]")?.click();
    };
    mark();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", go);
    area.addEventListener("pointermove", move);
    area.addEventListener("click", click);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", go);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("click", click);
      area.removeAttribute("data-live");
      road?.dispose();
    };
  }, [screens]);

  return <div className="drive-view" aria-hidden="true"><canvas ref={canvas} /></div>;
}
