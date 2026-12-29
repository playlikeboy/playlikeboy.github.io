import { Logo, isLogo } from "@/components/logos";
import Link from "next/link";
import type { ReactNode } from "react";
import { Ext, Page, PageHead, Shot } from "@/components/sign";
import type { Shot as ShotData } from "@/data/shots";

export type CaseLink = [key: string, href: string, label?: string];

const TOP_LINKS = ["Live", "Code", "Play"];

/** One case study: the sign, a capture of the product, then the write-up. */
export function CaseStudy({
  title,
  fields,
  lede,
  links,
  shot,
  children,
}: {
  title: ReactNode;
  fields: [string, ReactNode][];
  lede: ReactNode;
  links: CaseLink[];
  shot?: ShotData;
  children: ReactNode;
}) {
  const link = ([k, href, label]: CaseLink, className: string) => {
    const text = label ?? href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    return href.startsWith("/") ? (
      <Link href={href} className={className}>{text}</Link>
    ) : (
      <Ext href={href} className={className}>{text}</Ext>
    );
  };
  return (
    <Page>
      <PageHead mark={shot && isLogo(shot.name) ? <Logo name={shot.name} /> : undefined} title={title} fields={fields} back={<Link href="/projects" className="a-link font-semibold">All projects</Link>}>
        {lede}
        <p className="mt-6 flex flex-wrap gap-3 text-base">
          {links.filter(([k]) => TOP_LINKS.includes(k)).map((l) => (
            <span key={l[1]}>{link(l, `btn ${l[0] === "Code" ? "" : "btn-solid"}`)}</span>
          ))}
        </p>
      </PageHead>
      {shot && <Shot shot={shot} sizes="(min-width: 1280px) 1216px, 100vw" className="shot-edge mb-12" eager />}
      <div className="letter">{children}</div>
      <ul className="mt-12 max-w-measure border-t-2 border-foreground">
        {links.map((l) => (
          <li key={l[0] + l[1]} className="flex flex-wrap gap-x-4 border-b border-border py-2.5">
            <span className="w-32 shrink-0 font-bold">{l[0].replace(/-/g, " ")}</span>
            <span className="min-w-0 [overflow-wrap:anywhere]">{link(l, "a-link")}</span>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export function caseStudyMetadata(slug: string, title: string, description: string) {
  const url = `https://playlikeboy.github.io/projects/${slug}`;
  return {
    title: { absolute: `${title} — Shaswat Raj` },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — Shaswat Raj`,
      description,
      url,
      siteName: "Shaswat Raj",
      locale: "en_US",
      type: "article" as const,
      images: [{ url: `/projects/${slug}/og.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${title} — Shaswat Raj`,
      description,
      creator: "@SH20RAJ",
      images: [`/projects/${slug}/og.png`],
    },
  };
}
