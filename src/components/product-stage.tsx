import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo, type LogoName } from "@/components/logos";
import { Ext, Shot } from "@/components/sign";
import type { Venture } from "@/data/ventures";

export interface StageItem {
  id: LogoName;
  v: Venture;
  bg: string;
  ink: "light" | "dark";
}

/**
 * Pick a logo and the stage shows that product. The choice is a group of radio
 * buttons and the rest is CSS, so arrow keys work and it needs no JavaScript.
 * All panels share one grid cell, so the page never jumps.
 */
export function ProductStage({ items }: { items: StageItem[] }) {
  const rules = items
    .map(({ id }) => `.stage:has(#pick-${id}:checked) [data-panel="${id}"]{visibility:visible;opacity:1;clip-path:inset(0 0 0 0 round 16px);z-index:1}`)
    .join("");
  return (
    <div className="stage">
      <style dangerouslySetInnerHTML={{ __html: `@supports selector(:has(*)){${rules}}` }} />
      <fieldset className="stage-picker" data-motion="">
        <legend className="sr-only">Pick a product to see it</legend>
        {items.map(({ id, v }, i) => (
          <div key={id} className="stage-pick">
            <input type="radio" name="product" id={`pick-${id}`} defaultChecked={i === 0} className="peer sr-only" />
            <label htmlFor={`pick-${id}`}>
              <Logo name={id} />
              <span>{v.name.split(":")[0]}</span>
            </label>
          </div>
        ))}
      </fieldset>
      <div className="stage-panels">
        {items.map(({ id, v, bg, ink }) => (
          <article key={id} data-panel={id} className="stage-panel" data-ink={ink} style={{ "--panel": bg } as CSSProperties}>
            <div className="stage-copy">
              <h3 className="text-[length:var(--step-3)]">{v.name}</h3>
              <p className="mt-3 text-[length:var(--step-1)] font-bold leading-snug">{v.line}</p>
              <p className="mt-3 max-w-[48ch]">{v.body}</p>
              <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 font-semibold">
                <Ext href={v.live} className="btn stage-btn">{id === "raj" ? "Play it" : `Open ${v.live.replace("https://", "")}`}</Ext>
                <Link href={v.study} className="a-link">Case study</Link>
                {v.code && <Ext href={v.code}>Code</Ext>}
                {v.source && <Ext href={v.source.href}>{v.source.label}</Ext>}
              </p>
            </div>
            <Link href={v.study} tabIndex={-1} aria-hidden="true" className="stage-shot">
              <Shot shot={v.shot} sizes="(min-width: 1024px) 780px, 100vw" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
