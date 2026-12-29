"use client";

import type { PointerEvent, ReactNode } from "react";

/** Green sign whose surface brightens where the pointer is, like a sign in headlights. Content works without JS. */
export function DistanceBoard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const light = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
    el.dataset.lit = "";
  };
  return (
    <div className={`board ${className}`} onPointerMove={light} onPointerLeave={(e) => delete e.currentTarget.dataset.lit}>
      {children}
    </div>
  );
}
