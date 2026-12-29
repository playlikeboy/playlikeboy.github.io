"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { City, CityWindowAt } from "@/lib/city3d";
import type { CityBuilding } from "@/lib/city";

const SWITCH_ON = 7; // seconds for every light to come on, first merge to last
const clamp = (v: number, a: number, b: number) => Math.min(Math.max(a, b), Math.max(a, v));
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/**
 * A street at night where every building is a project and every lit window is a
 * pull request its maintainers merged. The lights come on in the order the
 * merges happened. Drag or use the arrows to go along the street; point at a
 * window to see which pull request it is, and click to open it.
 *
 * It's a picture until it is near the screen, and stays one without WebGL.
 * The same pull requests are a plain list on /open-source.
 */
export function MergeCity({ children, total }: { children: ReactNode; total: number }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const area = root.current!, el = canvas.current!;
    const $ = <T extends HTMLElement>(q: string) => area.querySelector<T>(q)!;
    const sign = $<HTMLAnchorElement>(".city-sign"), plate = $(".city-plate"), count = $(".city-count");
    const back = $<HTMLButtonElement>("[data-go='-1']"), on = $<HTMLButtonElement>("[data-go='1']");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let city: City | null = null;
    let gone = false, seen = false, started = false, raf = 0, last = 0;
    let x = 0, want = 0, clock = 0, lit = -1, stop = 0, rider = 0;
    let drag: { id: number; from: number; x: number; far: number } | null = null;
    let picked: CityWindowAt | null = null;

    const wide = () => area.clientWidth >= 1024;
    // On a wide screen the words are on the left, so the building stands to the right.
    const shift = () => (wide() ? city!.across() * 0.17 : 0);
    const bound = (v: number) => { const half = city!.across() / 2; return clamp(v, half - 9 - shift(), city!.length - half + 9); };

    const label = () => {
      const s = city!.stops[stop];
      plate.innerHTML = "";
      const b = document.createElement("b");
      b.textContent = s.name;
      plate.append(b, ` ${s.count} merged`);
      back.disabled = stop === 0;
      on.disabled = stop === city!.stops.length - 1;
    };
    const visit = (i: number) => {
      stop = clamp(i, 0, city!.stops.length - 1);
      rider = city!.stops[stop].park;
      want = bound(city!.stops[stop].x - shift());
      label();
      hide();
      go();
    };
    const nearest = (at: number) => city!.stops.reduce((best, s, i) => (Math.abs(s.x - at) < Math.abs(city!.stops[best].x - at) ? i : best), 0);
    const hide = () => { if (city) city.windowAt(-1e4, -1e4, 1); picked = null; sign.hidden = true; el.style.cursor = ""; };
    const place = () => {
      if (!picked) return;
      const w = sign.offsetWidth, h = sign.offsetHeight, width = area.clientWidth;
      const above = picked.y - h - 14 > 8;
      sign.style.transform = `translate(${Math.round(clamp(picked.x - w / 2, 10, width - w - 10))}px, ${Math.round(above ? picked.y - h - 14 : picked.y + 40)}px)`;
    };
    const pick = (px: number, py: number, reach: number) => {
      const found = city!.windowAt(px, py, reach);
      if (!found) return hide();
      if (picked?.window.url !== found.window.url) {
        const w = found.window;
        sign.href = w.url;
        sign.querySelector("strong")!.textContent = w.title;
        sign.querySelector("span")!.textContent = `${w.repo} #${w.number}, merged ${day(w.date)}`;
        sign.hidden = false;
        const i = city!.stops.findIndex((s) => s.name === found.building);
        if (i !== stop) { stop = i; label(); }
        rider = city!.stops[i].park;
      }
      picked = found;
      el.style.cursor = "pointer";
      place();
      go();
    };

    const tick = (now: number) => {
      raf = 0;
      if (!city) return;
      const dt = Math.min(0.05, (now - (last || now - 16)) / 1000);
      last = now;
      const still = calm.matches;
      if (started && clock < 1) clock = still ? 1 : Math.min(1, clock + dt / SWITCH_ON);
      // Slow for the first few lights, so you see them one at a time.
      const n = Math.round(city.count * clock ** 1.7);
      if (n !== lit) {
        lit = n;
        city.lightUp(n);
        count.textContent = n ? `${n} merged by ${day(city.dateOf(n))}` : "";
      }
      x = still || Math.abs(want - x) < 0.01 ? want : x + (want - x) * (1 - Math.exp(-dt * 4.5));
      const left = city.ride(rider, still ? 99 : dt);
      city.draw(x);
      if (picked && x !== want) hide();
      if (clock < 1 || x !== want || left > 0.02) go();
      else last = 0;
    };
    const go = () => { if (!raf && city && seen && !document.hidden) raf = requestAnimationFrame(tick); };

    const size = () => {
      if (!city) return;
      city.resize(area.clientWidth, area.clientHeight);
      want = x = bound(city.stops[stop].x - shift());
      hide();
      go();
    };

    let asked = false;
    const start = async () => {
      if (asked) return;
      asked = true;
      try {
        const [{ createCity }, plan] = await Promise.all([import("@/lib/city3d"), fetch("/city.json").then((r) => r.json() as Promise<CityBuilding[]>)]);
        const made = await createCity(el, plan);
        if (gone) return made.dispose();
        city = made;
        stop = nearest(city.tallest);
        rider = city.stops[stop].park;
        size();
        label();
        area.setAttribute("data-live", "");
      } catch {
        // No WebGL, or a file didn't load: the picture stays.
      }
    };

    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); start(); } }, { rootMargin: "80% 0px" });
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (e.intersectionRatio > 0.3) started = true;
      last = 0;
      go();
    }, { threshold: [0, 0.32] });
    const ro = new ResizeObserver(size);
    near.observe(area);
    io.observe(area);
    ro.observe(area);

    const spot = (e: PointerEvent) => { const r = area.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
    const down = (e: PointerEvent) => { if (city && e.button === 0) drag = { id: e.pointerId, from: e.clientX, x: want, far: 0 }; };
    const move = (e: PointerEvent) => {
      if (!city) return;
      if (drag && drag.id === e.pointerId) {
        const dx = e.clientX - drag.from;
        drag.far = Math.max(drag.far, Math.abs(dx));
        if (drag.far > 6) {
          if (!el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
          hide();
          want = bound(drag.x - (dx / area.clientWidth) * city.across() * 1.25);
          const i = nearest(want + shift());
          if (i !== stop) { stop = i; rider = city.stops[i].park; label(); }
          el.style.cursor = "grabbing";
          go();
        }
        return;
      }
      if (e.pointerType !== "touch") pick(...spot(e), 26);
    };
    const up = (e: PointerEvent) => {
      if (!city || !drag || drag.id !== e.pointerId) return;
      const moved = drag.far > 6;
      drag = null;
      el.style.cursor = "";
      if (moved || e.type === "pointercancel") return;
      pick(...spot(e), e.pointerType === "touch" ? 40 : 26);
      // A finger can't point first, so a tap shows the sign and the sign is the link.
      if (picked && e.pointerType !== "touch") window.open(sign.href, "_blank", "noopener");
    };
    const leave = (e: PointerEvent) => { if (e.pointerType !== "touch" && !drag) { hide(); go(); } };
    const step = (e: MouseEvent) => {
      const b = (e.target as Element).closest<HTMLElement>("[data-go]");
      if (b && city) visit(stop + Number(b.dataset.go));
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerleave", leave);
    area.addEventListener("click", step);
    document.addEventListener("visibilitychange", go);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerleave", leave);
      area.removeEventListener("click", step);
      document.removeEventListener("visibilitychange", go);
      area.removeAttribute("data-live");
      city?.dispose();
    };
  }, []);

  return (
    <div ref={root} className="city asphalt">
      <picture>
        <source media="(min-width: 1024px)" srcSet="/city/wide.webp" />
        <img src="/city/tall.webp" alt={`A street at night. Each building is a project and each of its ${total} lit windows is one merged pull request; OneBusAway is the tallest.`} loading="lazy" decoding="async" className="city-poster" />
      </picture>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="shell city-words">{children}</div>
      <a className="city-sign" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" hidden><strong /><span /></a>
      <div className="shell city-bar">
        <div className="city-walk">
          <button type="button" data-go="-1" aria-label="Previous building"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" /></svg></button>
          <p className="city-plate" aria-live="polite" />
          <button type="button" data-go="1" aria-label="Next building"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg></button>
        </div>
        <p className="city-count" aria-hidden="true" />
      </div>
    </div>
  );
}
