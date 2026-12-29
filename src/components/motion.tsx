"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { BikeSide } from "@/components/pictogram";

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

/** The strip of road under the header. The bike shows how far down the page you are. */
export function ScrollRoad() {
  const strip = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    let raf = 0;
    const set = () => {
      raf = 0;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      strip.current?.style.setProperty("--p", String(room > 0 ? Math.min(1, window.scrollY / room) : 0));
    };
    const queue = () => { raf ||= requestAnimationFrame(set); };
    set();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [path]);
  return (
    <div ref={strip} className="scroll-road" aria-hidden="true">
      <span className="scroll-road-run"><BikeSide className="scroll-road-bike" /></span>
    </div>
  );
}
