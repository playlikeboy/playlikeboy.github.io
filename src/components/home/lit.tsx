"use client";

import { useEffect, useRef } from "react";

/** A sentence whose words light up as it comes up the screen, like signs as you reach them. */
export function Lit({ children, className = "" }: { children: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current!, words = [...el.children] as HTMLElement[];
    let raf = 0;
    const set = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), h = window.innerHeight;
      const p = (h * 0.86 - r.top) / (r.height * 0.75 + h * 0.3);
      words.forEach((w, i) => w.toggleAttribute("data-dim", i / words.length > p));
    };
    const queue = () => { raf ||= requestAnimationFrame(set); };
    set();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, []);
  return (
    <p ref={root} className={`lit ${className}`}>
      {children.split(" ").map((w, i) => <span key={i}>{w} </span>)}
    </p>
  );
}
