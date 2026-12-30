"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Search } from "lucide-react";
import { OPEN_PALETTE_EVENT } from "@/components/nav-actions";

interface Item {
  id: string;
  label: string;
  hint: string;
  run: () => void | Promise<void>;
}

const PROJECTS = [
  ["campusloop", "CampusLoop", "social app for college students"],
  ["ruxs", "RUXs", "one app for a neighbourhood"],
  ["sopkit", "SopKit", "browser tools for files, text and code"],
  ["indexfast", "IndexFast", "gets new pages into search engines"],
  ["daksha", "Daksha", "assistant that remembers your life"],
  ["sketchflow", "SketchFlow", "diagrams saved to your GitHub repo"],
  ["scriptly", "ScriptlyStore", "marketplace for code"],
  ["raj", "RAJ: Calcutta 1940", "open-world game in the browser"],
  ["bitotsav-2026", "Bitotsav '26", "festival platform"],
  ["gemini-cli", "Gemini CLI fix", "merged pull request"],
  ["sopplayer", "SopPlayer", "HTML5 video player"],
] as const;

export function CommandPalette({ posts }: { posts: { slug: string; title: string }[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [notice, setNotice] = useState("");
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setIndex(0);
    setNotice("");
    returnFocus.current?.focus?.();
  }, []);

  const go = useCallback(
    (href: string) => () => {
      if (href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf")) {
        window.open(href, href.startsWith("mailto:") ? "_self" : "_blank", "noopener");
      } else {
        router.push(href);
      }
      close();
    },
    [router, close],
  );

  const items: Item[] = useMemo(
    () => [
      { id: "home", label: "Home", hint: "products, open source, contact", run: go("/") },
      { id: "oss", label: "Open source", hint: "every merged pull request", run: go("/open-source") },
      { id: "bugs", label: "Bug journal", hint: "holes I found in other people's code", run: go("/bugs") },
      { id: "proof", label: "Proof", hint: "check every claim yourself", run: go("/proof") },
      { id: "sde", label: "Role: SDE", hint: "evidence for software engineering roles", run: go("/roles/sde") },
      { id: "fde", label: "Role: Forward Deployed Engineer", hint: "evidence for FDE roles", run: go("/roles/fde") },
      { id: "devops", label: "Role: DevOps / Platform", hint: "evidence for infra roles", run: go("/roles/devops") },
      { id: "ai", label: "Role: AI Engineer", hint: "evidence for AI / LLM roles", run: go("/roles/ai") },
      { id: "fullstack", label: "Role: Full-Stack / Product", hint: "evidence for product engineering roles", run: go("/roles/fullstack") },
      { id: "founding", label: "Role: Founding Engineer", hint: "evidence for startup roles", run: go("/roles/founding") },
      { id: "projects", label: "Projects", hint: "the eight products I run, and work with others", run: go("/projects") },
      ...PROJECTS.map(([slug, label, hint]) => ({ id: slug, label, hint: `case study: ${hint}`, run: go(`/projects/${slug}`) })),
      { id: "exploring", label: "Exploring", hint: "Blood, Rust and projects I want to try", run: go("/exploring") },
      { id: "status", label: "Status", hint: "live uptime of my products", run: go("/status") },
      { id: "resume", label: "Resume", hint: "one page", run: go("/resume") },
      { id: "pdf", label: "Download resume PDF", hint: "/resume.pdf", run: go("/resume.pdf") },
      { id: "story", label: "Story", hint: "how I got here", run: go("/story") },
      { id: "timeline", label: "Timeline", hint: "merges, posts and launches by day", run: go("/timeline") },
      { id: "ride", label: "Ride the road", hint: "a small game: dodge the bugs", run: go("/ride") },
      { id: "blog", label: "Blog", hint: "writing", run: go("/blog") },
      ...posts.map((p) => ({ id: `post-${p.slug}`, label: p.title, hint: "post", run: go(`/blog/${p.slug}`) })),
      { id: "github", label: "GitHub", hint: "github.com/playlikeboy", run: go("https://github.com/playlikeboy") },
      { id: "linkedin", label: "LinkedIn", hint: "linkedin.com/in/sh20raj", run: go("https://www.linkedin.com/in/sh20raj/") },
      { id: "razorpay", label: "Support via Razorpay", hint: "razorpay.me/@iamsh", run: go("https://razorpay.me/@iamsh") },
      { id: "paypal", label: "Support via PayPal", hint: "paypal.me/sh20raj", run: go("https://paypal.me/sh20raj") },
      {
        id: "copy-email",
        label: "Copy email address",
        hint: "sh20raj@gmail.com",
        run: async () => {
          try {
            await navigator.clipboard.writeText("sh20raj@gmail.com");
            setNotice("Copied sh20raj@gmail.com");
          } catch {
            setNotice("Couldn't copy. The address is sh20raj@gmail.com");
          }
        },
      },
      {
        id: "theme",
        label: resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        hint: "theme",
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          close();
        },
      },
    ],
    [go, posts, resolvedTheme, setTheme, close],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.hint}`.toLowerCase().includes(q)) : items;
  }, [items, query]);

  useEffect(() => {
    const openPalette = () => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else openPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, openPalette);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, openPalette);
    };
  }, [open, close]);

  useEffect(() => setIndex(0), [query]);
  useEffect(() => {
    if (open) document.querySelector('#palette-list [aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index, open]);

  if (!open) return null;

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[index]?.run();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-ink/60 px-4 pt-[12vh]" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search pages and actions"
        className="w-full max-w-xl overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-[0_24px_60px_-16px_hsl(var(--ink)/0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-5 text-muted-foreground" aria-hidden="true" />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={filtered[index] ? `palette-${filtered[index].id}` : undefined}
            aria-label="Search pages and actions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="campusloop, bugs, devops…"
            className="h-14 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
          />
          <kbd className="font-sans text-sm text-muted-foreground">esc</kbd>
        </div>
        <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2 text-base">
          {filtered.length === 0 && <li className="px-3 py-6 text-center text-muted-foreground">Nothing matches &ldquo;{query}&rdquo;.</li>}
          {filtered.map((item, i) => (
            <li
              key={item.id}
              id={`palette-${item.id}`}
              role="option"
              aria-selected={i === index}
              onMouseEnter={() => setIndex(i)}
              onClick={() => item.run()}
              className={`flex cursor-pointer items-baseline justify-between gap-4 rounded-lg px-3 pb-1.5 pt-2 ${i === index ? "bg-accent text-accent-foreground" : ""}`}
            >
              <span className="min-w-0 font-semibold">{item.label}</span>
              <span className="max-w-[55%] shrink-0 truncate text-sm text-muted-foreground">{item.hint}</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-border px-4 pb-2 pt-2.5 text-sm text-muted-foreground" aria-live="polite">
          {notice || "Arrow keys to move, Enter to open, Esc to close"}
        </p>
      </div>
    </div>
  );
}
