import Link from "next/link";
import { Ext, Page, PageHead, SectionHeading, State } from "@/components/sign";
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
  const title = `${role.title} — ${DATA.name}`;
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
      <PageHead
        sign="fork"
        title={role.title}
        fields={[
          ["Looking for", role.lookingFor],
        ]}
      >
        <p className="font-semibold">{role.headline}</p>
        <p className="mt-2">{role.summary}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-base">
          <a href={`/resume-${role.slug}.pdf`} className="btn btn-solid">Résumé for this role</a>
          <a href="mailto:sh20raj@gmail.com" className="btn">Email me</a>
          <Ext href="https://github.com/playlikeboy" className="btn">GitHub</Ext>
        </div>
      </PageHead>

      <h2 className="mb-5 text-[length:var(--step-2)]">Evidence</h2>
      <ol className="divide-y divide-border border-b border-t-2 border-border border-t-foreground">
        {role.evidence.map((e) => (
          <li key={e.title} className="py-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-[1.4rem]">
                {e.href.startsWith("/") ? (
                  <Link href={e.href} className="decoration-2 underline-offset-4 hover:underline">{e.title}</Link>
                ) : (
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="decoration-2 underline-offset-4 hover:underline">{e.title}</a>
                )}
              </h3>
              {e.status && <State state={e.status} />}
            </div>
            <p className="mt-1.5 max-w-measure text-muted-foreground">{e.detail}</p>
          </li>
        ))}
      </ol>

      <SectionHeading>Stack</SectionHeading>
      <p className="max-w-measure text-[length:var(--step-1)] leading-snug">{role.stack.join(", ")}</p>

      <SectionHeading>How I work</SectionHeading>
      <ul className="dashes max-w-measure space-y-2.5">
        {role.howIWork.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <SectionHeading>Other roles</SectionHeading>
      <ul className="border-t-2 border-foreground">
        {others.map((r) => (
          <li key={r.slug} className="border-b border-border py-3">
            <Link href={`/roles/${r.slug}`} className="text-lg font-bold decoration-2 underline-offset-4 hover:underline">{r.title}</Link>
            <p className="text-muted-foreground">{r.headline}</p>
          </li>
        ))}
      </ul>
    </Page>
  );
}
