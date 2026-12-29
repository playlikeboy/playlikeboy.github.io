import { getPost, getPostIndex } from "@/data/blog";
import Link from "next/link";
import { FixDiagram } from "@/components/fix-diagram";
import { longDate, shortDate } from "@/lib/dates";
import { DATA } from "@/data/resume";
import { Ext, Page, PageHead } from "@/components/sign";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Posts retired on 2026-11-19: generic pieces whose claims had no sources.
// Old links land here and are sent on to the closest current page.
const RETIRED: Record<string, string> = {
  "ai-in-2026": "/blog",
  "aws-cloud": "/roles/devops",
  "building-resumeflow": "/projects",
  "devops-mastery": "/roles/devops",
  "hello-world": "/blog",
  "my-journey": "/story",
  "open-source-tips": "/open-source",
  "seo-skills": "/blog",
  "sh20raj-profile": "/story",
  "why-nextjs-15": "/blog",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [...getPostIndex().map((post) => ({ slug: post.slug })), ...Object.keys(RETIRED).map((slug) => ({ slug }))];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  if (RETIRED[slug]) return { title: "Moved", robots: { index: false, follow: true } };
  let post = await getPost(slug);

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  let ogImage = image ? `${DATA.url}${image}` : `${DATA.url}/og.png`;

  return {
    title,
    description,
    alternates: {
      // Posts that appeared on Dev.to first point search engines there.
      canonical: post.metadata.source ?? `${DATA.url}/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${DATA.url}/blog/${post.slug}`,
      siteName: "Shaswat Raj Portfolio",
      locale: "en_US",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
      creator: "@SH20RAJ",
    },
  };
}

export default async function Blog({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const to = RETIRED[slug];
  if (to) {
    return (
      <Page>
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
        <link rel="canonical" href={`${DATA.url}${to === "/" ? "" : to}`} />
        <PageHead title="This post was retired">
          <p>
            It has moved on. Continue to <a href={to} className="a-link">{to}</a>.
          </p>
        </PageHead>
      </Page>
    );
  }
  let post = await getPost(slug);

  if (!post) {
    notFound();
  }
  const { title, summary, publishedAt, mergedAt, pr, source, diagram, topics } = post.metadata;
  const index = getPostIndex();
  const at = index.findIndex((p) => p.slug === slug);
  const around = [["Newer", index[at - 1]], ["Older", index[at + 1]]] as const;

  return (
    <section id="blog">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${DATA.url}${post.metadata.image}`
              : DATA.avatarUrl,
            url: `${DATA.url}/blog/${post.slug}`,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${DATA.url}/blog/${post.slug}`,
            },
            author: {
              "@type": "Person",
              name: DATA.name,
              url: DATA.url,
            },
            publisher: {
              "@type": "Person",
              name: DATA.name,
              url: DATA.url,
            },
            isPartOf: {
              "@type": "Blog",
              name: "Shaswat Raj's Blog",
              url: `${DATA.url}/blog`,
            },
          }),
        }}
      />
      <Page>
        <PageHead
          sign={topics.includes("Open source") ? "merge" : topics.includes("Products") ? "works" : "lines"}
          title={title}
          back={<Link href="/blog" className="a-link font-semibold">All writing</Link>}
          fields={[
            ["Published", `${longDate(publishedAt)}, ${post.minutes} min read`],
            ...(mergedAt && pr ? [["Fix merged", <Ext key="pr" href={pr}>{longDate(mergedAt)}</Ext>] as [string, React.ReactNode]] : []),
            ...(source ? [["First published", <Ext key="s" href={source}>On Dev.to</Ext>] as [string, React.ReactNode]] : []),
          ]}
        >
          <p>{summary}</p>
        </PageHead>
        {diagram && <FixDiagram name={diagram} className="mb-10 max-w-[42rem]" />}
        <article className="letter" dangerouslySetInnerHTML={{ __html: post.source }} />
        {source && (
          <p className="mt-10 max-w-measure text-muted-foreground">
            This post first appeared <Ext href={source}>on Dev.to</Ext> on {longDate(publishedAt)}. Links are updated and it is lightly trimmed here.
          </p>
        )}
        <nav aria-label="More posts" className="mt-14 grid gap-4 sm:grid-cols-2">
          {around.map(([label, p]) =>
            p ? (
              <Link key={label} href={`/blog/${p.slug}`} className={`turn row-link ${label === "Older" ? "sm:col-start-2 sm:text-right" : ""}`}>
                <span className="text-[0.9375rem]">{label}, {shortDate(p.publishedAt)}</span>
                <span className="row-title mt-1 block text-xl font-extrabold leading-tight">{p.title}</span>
              </Link>
            ) : null,
          )}
        </nav>
      </Page>
    </section>
  );
}
