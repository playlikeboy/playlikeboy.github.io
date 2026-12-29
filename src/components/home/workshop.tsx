import Link from "next/link";
import { FixDiagram } from "@/components/fix-diagram";
import { Ext, State } from "@/components/sign";
import type { fixes } from "@/data/ventures";

/**
 * Six bugs. Pick one and the bench shows it breaking, then working. The choice
 * is a group of radio buttons and the rest is CSS, so arrow keys work and it
 * needs no JavaScript. On phones every bug is simply listed.
 */
export function Workshop({ items }: { items: typeof fixes }) {
  const rules = items
    .map((f) => `.shop:has(#fix-${f.diagram}:checked) [data-bench="${f.diagram}"]{visibility:visible;opacity:1;transform:none}`)
    .join("");
  return (
    <div className="shop">
      <style dangerouslySetInnerHTML={{ __html: `@media (min-width:1024px){@supports selector(:has(*)){${rules}}}` }} />
      <fieldset className="shop-list">
        <legend className="sr-only">Pick a bug to see it</legend>
        {items.map((f, i) => (
          <div key={f.pr}>
            <input type="radio" name="fix" id={`fix-${f.diagram}`} defaultChecked={i === 0} className="sr-only" />
            <label htmlFor={`fix-${f.diagram}`}>
              <span className="shop-who">{f.project}</span>
              <span className="shop-title">{f.title}</span>
            </label>
          </div>
        ))}
      </fieldset>
      <div className="shop-bench">
        {items.map((f) => (
          <article key={f.pr} data-bench={f.diagram}>
            <FixDiagram name={f.diagram} />
            <div className="shop-note">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
                <span className="font-bold text-foreground">{f.project}</span> {f.lang} <State state={f.state} />
              </p>
              <h3 className="mt-2 text-2xl lg:sr-only">{f.title}</h3>
              <p className="mt-2 max-w-[58ch] text-lg leading-relaxed text-muted-foreground lg:text-foreground/90">{f.body}</p>
              <p className="mt-3 flex flex-wrap gap-x-6 font-semibold">
                <Ext href={f.pr}>Pull request {f.prLabel}</Ext>
                {f.post && <Link href={f.post} className="a-link">Read the write-up</Link>}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
