import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/logos";
import { DriveScene } from "@/components/road/drive-scene";
import { Ext, Shot } from "@/components/sign";
import type { StageItem } from "@/data/stage";

/**
 * The products on /projects as stops on a night road. Each stop is a normal
 * list item with its own sign and picture, so the page works as it is; when
 * the 3D road is ready the pictures move onto giant screens beside it, and
 * scrolling rides from one to the next.
 */
export function NightDrive({ items }: { items: StageItem[] }) {
  return (
    <section className="drive asphalt" aria-label="Products">
      <DriveScene screens={items.map(({ id, v, glow }) => ({ id, glow, src: `/shots/${v.shot.name}-${v.shot.widths[v.shot.widths.length - 1]}.webp` }))} />
      <ol className="drive-stops">
        {items.map(({ id, v, bg, ink, glow }, i) => {
          const name = v.name.split(":")[0], wide = Math.max(4, name.length);
          return (
          <li key={id} id={id} className="drive-stop">
            <div className="shell drive-row">
              <article className="drive-sign" data-ink={ink} style={{ "--panel": bg, "--glow": glow, "--drive-name": `clamp(2.05rem, ${(62 / wide).toFixed(1)}vw, ${(31 / wide).toFixed(2)}rem)` } as CSSProperties}>
                <div>
                  <h2 className={`pave drive-name ${id === "ruxs" ? "normal-case" : ""}`}>{name}</h2>
                  <p className="mt-2 text-[length:var(--step-1)] font-bold leading-snug">{v.line}</p>
                  <p className="drive-body mt-3">{v.body}</p>
                  <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 font-semibold">
                    <Ext href={v.live} className="btn stage-btn">{id === "raj" ? "Play it" : `Open ${v.live.replace("https://", "")}`}</Ext>
                    <span className="hidden basis-full lg:block" />
                    <Link href={v.study} className="a-link" data-study="">Case study</Link>
                    {v.code && <Ext href={v.code}>Code</Ext>}
                    {v.source && <Ext href={v.source.href}>{v.source.label}</Ext>}
                  </p>
                </div>
              </article>
              <div className="drive-picture"><Shot shot={v.shot} sizes="(min-width: 1024px) 50vw, 100vw" eager={i === 0} /></div>
            </div>
          </li>
          );
        })}
      </ol>
      <nav className="drive-rail" aria-label="Jump to a product">
        {items.map(({ id, v }) => (
          <a key={id} href={`#${id}`} data-stop={id} aria-label={v.name}><Logo name={id} /></a>
        ))}
      </nav>
    </section>
  );
}
