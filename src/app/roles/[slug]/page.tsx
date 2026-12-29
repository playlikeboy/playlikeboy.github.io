import Link from "next/link";
import type { ReactNode } from "react";
import { FixDiagram } from "@/components/fix-diagram";
import { Ext, Page, PageHead, Shot, State } from "@/components/sign";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { roles, getRole } from "@/data/roles";

export const dynamicParams = false;

export function generateStaticParams() {
  return roles.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getRole(slug);
  if (!role) return {};
  const title = `${role.title} | ${DATA.name}`;
  const url = `${DATA.url}/roles/${role.slug}`;
  return {
    title: { absolute: title },
    description: role.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: role.summary,
      url,
      siteName: "Shaswat Raj Portfolio",
      locale: "en_US",
      type: "profile",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: role.summary,
      creator: "@SH20RAJ",
      images: ["/og.png"],
    },
  };
}

export default async function RolePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getRole(slug);
  if (!role) notFound();
  const others = roles.filter((r) => r.slug !== role.slug);

  return (
    <Page>
      <PageHead sign="fork" title={role.title} fields={[["Looking for", role.lookingFor], ["Graduating", "May 2028, B.Tech CSE at BIT Mesra"]]}>
        <p className="text-[length:clamp(1.4rem,1.1rem+1vw,2rem)] font-bold leading-snug tracking-tight">{role.headline}</p>
        <p className="mt-3">{role.summary}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-base">
          <a href={`/resume-${role.slug}.pdf`} className="btn btn-solid">Résumé for this role</a>
          <a href="mailto:sh20raj@gmail.com" className="btn">Email me</a>
          <Ext href="https://github.com/playlikeboy" className="btn">GitHub</Ext>
        </div>
      </PageHead>

      <ol className="cases">
        {role.evidence.map((e) => {
          const go = (children: ReactNode, className: string) =>
            e.href.startsWith("/") ? <Link href={e.href} className={className}>{children}</Link> : <Ext href={e.href} className={className}>{children}</Ext>;
          return (
            <li key={e.title} data-pic={e.shot || e.diagram ? "" : undefined}>
              <div className="min-w-0">
                {e.status && <State state={e.status} />}
                <h2 className="mt-2 text-[length:clamp(1.7rem,1.2rem+1.9vw,3rem)] !leading-[1.1]">{e.title}</h2>
                <p className="mt-4 max-w-[54ch] text-[1.1875rem] leading-relaxed text-muted-foreground">{e.detail}</p>
                <p className="mt-4 font-semibold">{go(e.link, "a-link")}</p>
              </div>
              {e.shot && <Shot shot={e.shot} sizes="(min-width: 1024px) 44rem, 100vw" />}
              {e.diagram && <FixDiagram name={e.diagram} />}
            </li>
          );
        })}
      </ol>

      <section className="mt-24 grid gap-x-16 gap-y-14 lg:grid-cols-2" aria-label="How I work and what I use">
        <div>
          <h2 className="pave text-[length:var(--pave-1)]">How I work</h2>
          <ul className="mt-4 space-y-3 text-[length:var(--step-1)] leading-snug">
            {role.howIWork.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="pave text-[length:var(--pave-1)]">What I use</h2>
          <p className="mt-4 text-[length:var(--step-1)] leading-relaxed">{role.stack.join(", ")}.</p>
        </div>
      </section>

      <nav className="gantry sign-green sheet sheet-green mt-24" aria-labelledby="exits">
        <h2 id="exits" className="pave text-[length:var(--pave-1)] !leading-[1.2]">Wrong exit?</h2>
        <ul className="mt-5 lg:columns-2 lg:gap-14">
          {others.map((r) => (
            <li key={r.slug} className="gantry-exit break-inside-avoid">
              <Link href={`/roles/${r.slug}`}>
                <span>{r.title}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg>
              </Link>
              <a href={`/resume-${r.slug}.pdf`} aria-label={`Résumé for ${r.title}, PDF`} className="gantry-pdf">PDF</a>
            </li>
          ))}
        </ul>
      </nav>
    </Page>
  );
}
