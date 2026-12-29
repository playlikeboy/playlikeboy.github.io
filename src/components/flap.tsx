"use client";

import { useEffect, useRef } from "react";

/**
 * A number on a split-flap board. The real number is in the page from the
 * start; when it first scrolls into view the digits flip up to it.
 */
export function Flap({ value, pad = 1, className = "" }: { value: number; pad?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const digits = String(value).padStart(pad, " ").split("");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cells = [...el.querySelectorAll<HTMLElement>("[data-digit]")];
    const timers: number[] = [];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      cells.forEach((cell, i) => {
        const end = cell.dataset.digit!;
        if (end === " ") return;
        const turns = 4 + i * 3;
        for (let k = turns; k >= 0; k--) {
          timers.push(window.setTimeout(() => {
            cell.firstElementChild!.textContent = k === 0 ? end : String((Number(end) + 10 - (k % 10)) % 10);
            cell.firstElementChild!.animate([{ transform: "rotateX(-88deg)" }, { transform: "none" }], { duration: 62, easing: "ease-out" });
          }, (turns - k) * 70));
        }
      });
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      cells.forEach((c) => { c.firstElementChild!.textContent = c.dataset.digit!; });
    };
  }, [value]);

  return (
    <span className={`flap ${className}`}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="flap-row">
        {digits.map((d, i) => (
          <span key={i} data-digit={d} className={d === " " ? "flap-cell flap-blank" : "flap-cell"}><span>{d}</span></span>
        ))}
      </span>
    </span>
  );
}
