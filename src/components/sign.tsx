import type { ReactNode } from "react";
import { RoadSign, type SignName } from "@/components/pictogram";
import type { Shot as ShotData } from "@/data/shots";

/** Label and value pairs, used beside a page title. */
export function Facts({ fields, className = "" }: { fields: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={`facts ${className}`}>
      {fields.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const stateClass: Record<string, string> = {
  merged: "state-go",
  "fixed (merged)": "state-go",
  live: "state-go",
  "public record": "state-go",
  "in review": "state-wait",
  "fix in review": "state-wait",
  "fix ready": "state-wait",
  "in progress": "state-wait",
};

/** Small sign plate for a status: green is done or live, yellow is waiting on someone. */
export function State({ state }: { state: string }) {
  return <span className={`state ${stateClass[state] ?? "state-plain"}`}>{state}</span>;
}

/** One quiet "label: value" line. */
export function Meta({ k, children }: { k: string; children: ReactNode }) {
  return (
    <p className="meta">
      <b>{k.replace(/-/g, " ")}:</b> {children}
    </p>
  );
}

export function Ext({ href, children, className = "a-link" }: { href: string; children: ReactNode; className?: string }) {
  const web = /^https?:/.test(href);
  return (
    <a href={href} className={className} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

/** A product capture, served at the size the layout needs. */
export function Shot({ shot, sizes, className = "", eager = false }: { shot: ShotData; sizes: string; className?: string; eager?: boolean }) {
  const src = (w: number) => `/shots/${shot.name}-${w}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export: files are pre-sized
    <img
      src={src(shot.widths[shot.widths.length - 1])}
      srcSet={shot.widths.map((w) => `${src(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`shot ${className}`}
    />
  );
}

/** Every inner page opens on the same road at night, with its own sign beside it. */
export function PageHead({
  title,
  fields = [],
  back,
  sign,
  mark,
  children,
}: {
  title: ReactNode;
  fields?: [string, ReactNode][];
  back?: ReactNode;
  /** Pictogram that says what the page is about. */
  sign?: SignName;
  /** A product's logo, shown in the same place. */
  mark?: ReactNode;
  children?: ReactNode;
}) {
  // Short titles are painted in capitals. A long one is a sentence and is set like one.
  const long = typeof title !== "string" || title.length > 30;
  return (
    <header className="head night">
      <div className="head-road" aria-hidden="true"><i /></div>
      <div className="shell head-in">
        {back && <p className="mb-7">{back}</p>}
        <div className="head-grid">
          <div className="min-w-0">
            <h1 className={long ? "pave pave-mixed max-w-[24ch] text-[length:var(--pave-1)]" : "pave text-[length:clamp(2.9rem,1.5rem+4.7vw,5.8rem)]"}>{title}</h1>
            {children && <div className="mt-5 max-w-[46rem] text-[length:var(--step-1)] leading-normal text-white/85">{children}</div>}
            {fields.length > 0 && (
              <dl className="head-facts">
                {fields.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {(sign || mark) && (
            <div className="head-sign max-lg:order-first" data-motion="" data-logo={mark ? "" : undefined}>
              {sign ? <RoadSign name={sign} tone="yellow" /> : mark}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/** Page container for inner pages. */
export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`shell ${className}`}>{children}</div>;
}

export function SectionHeading({ id, children, aside }: { id?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div id={id} className="mb-5 mt-20 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h2 className="pave text-[length:var(--pave-1)]">{children}</h2>
      {aside && <div className="text-muted-foreground">{aside}</div>}
    </div>
  );
}
