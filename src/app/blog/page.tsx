import { getBlogPosts } from "@/data/blog";
import Link from "next/link";
import { Page, PageHead } from "@/components/sign";

export const metadata = {
  title: "Blog — Shaswat Raj",
  description: "Engineering write-ups: bugs I fixed in other people's code and systems I built, with every claim linked to its source.",
  alternates: {
    canonical: "https://playlikeboy.github.io/blog",
  },
  openGraph: {
    title: "Blog — Shaswat Raj",
    description: "Engineering write-ups: bugs I fixed in other people's code and systems I built, with every claim linked to its source.",
    url: "https://playlikeboy.github.io/blog",
    siteName: "Shaswat Raj",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Shaswat Raj",
    description: "Engineering write-ups: bugs I fixed in other people's code and systems I built, with every claim linked to its source.",
    creator: "@SH20RAJ",
    images: ["/og.png"],
  },
};

export default async function BlogPage() {
  const posts = (await getBlogPosts()).sort(
    (a, b) => new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
  );
  return (
    <Page>
      <PageHead title="Writing">
        <p>Notes on software, open source and building products. Longer pieces are on <a href="https://dev.to/sh20raj" className="a-link" target="_blank" rel="noopener noreferrer">Dev.to</a>.</p>
      </PageHead>
      {posts.length === 0 ? (
        <p className="text-muted-foreground">No posts yet.</p>
      ) : (
        <ul className="-mt-4 divide-y divide-border">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="row-link grid gap-x-10 gap-y-1 py-7 md:grid-cols-[minmax(0,1fr)_8rem]">
                <span className="row-title text-2xl font-extrabold leading-tight tracking-tight">{post.metadata.title}</span>
                <time className="text-[0.9375rem] tabular-nums text-muted-foreground md:pt-1.5 md:text-right">{post.metadata.publishedAt}</time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
