"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Search, Sun } from "lucide-react";

export const OPEN_PALETTE_EVENT = "open-command-palette";

export function NavActions() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";

  return (
    <div className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
        aria-label="Search the site"
        aria-keyshortcuts="Meta+K Control+K"
        className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-white/10"
      >
        <Search className="size-5" strokeWidth={2.25} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => setTheme(dark ? "light" : "dark")}
        aria-label={dark ? "Turn the lights on" : "Back to night"}
        className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-white/10"
      >
        {dark ? <Sun className="size-5" strokeWidth={2.25} aria-hidden="true" /> : <Moon className="size-5" strokeWidth={2.25} aria-hidden="true" />}
      </button>
    </div>
  );
}
