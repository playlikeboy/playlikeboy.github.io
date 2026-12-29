import { getPostIndex } from "@/data/blog";
import { PostIndex } from "@/components/post-index";
import { Ext, Page, PageHead } from "@/components/sign";

export const metadata = {
  title: "Writing | Shaswat Raj",
  description: "Write-ups of bugs I fixed in other people's code, notes on the products I run, and guides going back to 2023.",
  alternates: {
    canonical: "https://playlikeboy.github.io/blog",
  },
  openGraph: {
    title: "Writing | Shaswat Raj",
    description: "Write-ups of bugs I fixed in other people's code, notes on the products I run, and guides going back to 2023.",
    url: "https://playlikeboy.github.io/blog",
    siteName: "Shaswat Raj",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing | Shaswat Raj",
    description: "Write-ups of bugs I fixed in other people's code, notes on the products I run, and guides going back to 2023.",
    creator: "@SH20RAJ",
    images: ["/og.png"],
  },
};

export default function BlogPage() {
  const posts = getPostIndex();
  return (
    <Page>
      <PageHead sign="lines" title="Writing">
        <p>
          Bugs I fixed in other people&apos;s code, notes from the products I run, and older guides. Some appeared first on{" "}
          <Ext href="https://dev.to/sh20raj">Dev.to</Ext>, and those keep their original dates.
        </p>
      </PageHead>
      <PostIndex posts={posts} />
    </Page>
  );
}
