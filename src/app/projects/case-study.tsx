import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { FixDiagram, type DiagramName } from "@/components/fix-diagram";
import { Logo } from "@/components/logos";
import { Ext, Shot } from "@/components/sign";
import { stage } from "@/data/stage";

type CaseLink = [label: string, href: string];

interface CaseProps {
  /** A product on /projects. Its colours, picture and links come from src/data/stage.ts. */
  id?: string;
  /** For work that isn't one of my products. */
  name?: string;
  line?: string;
  diagram?: DiagramName;
  lede: ReactNode;
  fields: [string, ReactNode][];
  links?: CaseLink[];
  children: ReactNode;
}

const FIXED = { bg: "#0e2233", glow: "#1f5a86", ink: "light" } as const;

function To({ href, children, className = "a-link" }: { href: string; children: ReactNode; className?: string }) {
  return href.startsWith("/") ? <Link href={href} className={className}>{children}</Link> : <Ext href={href} className={className}>{children}</Ext>;
}

/** One case study: a plate in the product's own colours, then the write-up, then the next product. */
export function CaseStudy({ id, name, line, diagram, lede, fields, links = [], children }: CaseProps) {
  const at = stage.findIndex((s) => s.id === id);
  const item = at < 0 ? undefined : stage[at];
  const next = stage[(at + 1) % stage.length];
  const look = item ?? FIXED;
  const title = (name ?? item!.v.name).split(":")[0];
  const all: CaseLink[] = [...(item?.v.code ? [["Code", item.v.code] as CaseLink] : []), ...links];
  return (
    <article>
      <header className="case" data-ink={look.ink} style={{ "--panel": look.bg, "--glow": look.glow, "--n": Math.max(title.length, 5) } as CSSProperties}>
        <p><Link href="/projects" className="a-link font-semibold">All projects</Link></p>
        <h1 className={`pave case-name ${id === "ruxs" ? "normal-case" : ""}`}>{title}</h1>
        <div className="case-grid">
          <div className="case-copy">
            {item && <div data-motion="" className="mb-5 w-16"><Logo name={item.id} /></div>}
            <p className="max-w-[22ch] text-[length:clamp(1.6rem,1.15rem+1.7vw,2.7rem)] font-extrabold leading-[1.1] tracking-tight">{line ?? item!.v.line}</p>
            <div className="mt-5 max-w-[50ch] text-[1.1875rem] leading-relaxed">{lede}</div>
            <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
              {item && <Ext href={item.v.live} className="btn pane-btn">{id === "raj" ? "Play it in your browser" : `Open ${item.v.live.replace("https://", "")}`}</Ext>}
              {all.map(([label, href], i) => <To key={href} href={href} className={!item && i === 0 ? "btn pane-btn" : "a-link"}>{label}</To>)}
            </p>
          </div>
          {item ? <div className="case-shot"><Shot shot={item.v.shot} sizes="(min-width: 1024px) 60vw, 100vw" eager /></div> : diagram && <FixDiagram name={diagram} />}
        </div>
      </header>

      <div className="shell">
        <dl className="case-facts">
          {fields.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="case-parts">{children}</div>
      </div>

      <Link href={next.v.study} className="case-next" data-ink={next.ink} style={{ "--panel": next.bg, "--glow": next.glow, "--n": Math.max(next.v.name.split(":")[0].length, 5) } as CSSProperties}>
        <span className="block text-xl font-bold">Next product</span>
        <span className={`pave case-name block ${next.id === "ruxs" ? "normal-case" : ""}`}>{next.v.name.split(":")[0]}</span>
        <span className="block text-[length:var(--step-1)] font-semibold">{next.v.line}</span>
      </Link>
    </article>
  );
}

/** One section of the write-up: its title beside its text. */
export function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="case-part">
      <h2 className="pave pave-mixed">{title}</h2>
      <div className="letter">{children}</div>
    </section>
  );
}

export function caseStudyMetadata(slug: string, title: string, description: string) {
  const url = `https://playlikeboy.github.io/projects/${slug}`;
  const card = `/projects/${slug}/og.png`;
  return {
    title: { absolute: `${title} | Shaswat Raj` },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Shaswat Raj`,
      description,
      url,
      siteName: "Shaswat Raj",
      locale: "en_US",
      type: "article" as const,
      images: [{ url: card, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image" as const, title: `${title} | Shaswat Raj`, description, creator: "@SH20RAJ", images: [card] },
  };
}
