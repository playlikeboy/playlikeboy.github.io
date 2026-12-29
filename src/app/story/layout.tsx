import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How I got here | Shaswat Raj",
  description:
    "How Shaswat Raj got from small programs in Class 7 to leading a festival platform for 5,000 people, running eight products and fixing other people's open-source code.",
  alternates: {
    canonical: "https://playlikeboy.github.io/story",
  },
  openGraph: {
    title: "How I got here | Shaswat Raj",
    description:
      "From small programs in Class 7 to a festival platform for 5,000 people, eight products and open source.",
    url: "https://playlikeboy.github.io/story",
    siteName: "Shaswat Raj",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title: "How I got here | Shaswat Raj",
    description:
      "From small programs in Class 7 to a festival platform for 5,000 people, eight products and open source.",
    creator: "@SH20RAJ",
  },
};

export default function StoryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            name: "How I got here | Shaswat Raj",
            url: "https://playlikeboy.github.io/story",
            mainEntity: {
              "@type": "Person",
              name: "Shaswat Raj",
              url: "https://playlikeboy.github.io",
              jobTitle: "Software Engineer",
              sameAs: [
                "https://gitlab.com/SH20RAJ",
                "https://linkedin.com/in/sh20raj",
              ],
            },
          }),
        }}
      />
    </>
  );
}
