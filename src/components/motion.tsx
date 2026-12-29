"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks every [data-motion] element with data-on while it is on screen.
 * src/app/motion.css only animates inside [data-on], so drawings rest when
 * nobody is looking at them, and stay still without JavaScript.
 */
export function MotionWatcher() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        e.target.toggleAttribute("data-on", e.isIntersecting);
        if (e.isIntersecting) e.target.setAttribute("data-seen", "");
      }),
      { threshold: 0.2 },
    );
    const watch = () => document.querySelectorAll("[data-motion]").forEach((el) => io.observe(el));
    watch();
    // Filters and client navigation add elements later.
    const mo = new MutationObserver(watch);
    mo.observe(document.getElementById("main")!, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [path]);
  return null;
}

/** The pointer is a headlight: reflective signs (.sheet) glow where it falls. */
export function Headlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const root = document.documentElement.style;
    let raf = 0, x = 0, y = 0;
    const set = () => { raf = 0; root.setProperty("--hx", `${x}px`); root.setProperty("--hy", `${y}px`); };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; raf ||= requestAnimationFrame(set); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, []);
  return null;
}

/** The lane marking under the header lights up as you go down the page. */
export function ScrollRoad() {
  const strip = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    let raf = 0;
    const set = () => {
      raf = 0;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      strip.current?.style.setProperty("--p", String(room > 0 ? Math.min(1, window.scrollY / room) : 0));
      strip.current?.parentElement?.toggleAttribute("data-top", window.scrollY < 40);
    };
    const queue = () => { raf ||= requestAnimationFrame(set); };
    set();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [path]);
  return <div ref={strip} className="scroll-road" aria-hidden="true" />;
}
