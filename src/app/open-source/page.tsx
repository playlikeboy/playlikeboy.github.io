import Link from "next/link";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { CONTRIBUTIONS_REFRESHED } from "@/data/contributions";
import { Ext, Page, PageHead, SectionHeading, State } from "@/components/sign";
import { communityPatches, mergedByOrg, reviewPatches, seriesStats, type Patch } from "@/lib/series";

const title = `Open source — ${DATA.name}`;
const description = `All ${seriesStats.merged} pull requests by Shaswat Raj merged in projects maintained by other people, grouped by project, and the ${seriesStats.inReview} still in review.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${DATA.url}/open-source` },
  openGraph: { title, description, url: `${DATA.url}/open-source`, images: ["/og.png"] },
};

const OWN_SECTION = 5; // project owners with at least this many merges get their own section

function PatchList({ patches }: { patches: Patch[] }) {
  return (
    <ul className="border-t border-border">
      {patches.map((p) => (
        <li key={p.url} className="border-b border-border">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="row-link grid gap-x-6 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline"
          >
            <span className="row-title font-semibold leading-snug [overflow-wrap:anywhere]">{p.subject}</span>
            <span className="text-[0.9375rem] tabular-nums text-muted-foreground">
              {p.project} #{p.number}, {p.date}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function OpenSourcePage() {
  const big = mergedByOrg.filter((o) => o.patches.length >= OWN_SECTION);
  const small = mergedByOrg.filter((o) => o.patches.length < OWN_SECTION).flatMap((o) => o.patches);
  return (
    <Page>
      <PageHead
        sign="merge"
        title={`${seriesStats.merged} pull requests merged in projects I don't maintain`}
        fields={[
          ["In review", `${seriesStats.inReview} open pull requests`],
          ["Counted", `From GitHub on ${CONTRIBUTIONS_REFRESHED}, without my own organisations`],
        ]}
      >
        <p>
          Every one was reviewed and merged by that project&apos;s maintainers. The bugs behind many of them are in the{" "}
          <Link href="/bugs" className="a-link">bug journal</Link>.
        </p>
      </PageHead>

      {big.map((o) => (
        <section key={o.name}>
          <SectionHeading id={o.name.toLowerCase()} aside={`${o.patches.length} merged`}>{o.name}</SectionHeading>
          <PatchList patches={o.patches} />
        </section>
      ))}

      <SectionHeading id="more" aside={`${small.length} merged`}>Everywhere else</SectionHeading>
      <PatchList patches={small} />
      <p className="mt-4 max-w-measure text-muted-foreground">
        The gemini-cli and MoFA work was done from my earlier account, @SH20RAJ, so GitHub shows its author as &ldquo;ghost&rdquo;. The{" "}
        <Ext href="https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c">gemini-cli commit</Ext> carries my name.
      </p>

      <SectionHeading id="review" aside={<State state="in review" />}>Waiting on review</SectionHeading>
      <PatchList patches={reviewPatches} />

      <SectionHeading id="community" aside="Not counted above">Merged in my own organisation and ACM BIT Mesra</SectionHeading>
      <PatchList patches={communityPatches} />
    </Page>
  );
}
