import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";
import { getPostTitles } from "@/data/blog";
import { ThemeProvider } from "@/components/theme-provider";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { Overpass, Overpass_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Headlight, MotionWatcher } from "@/components/motion";
import "./globals.css";
import "./motion.css";

// Overpass is the open-source typeface drawn from Highway Gothic, the lettering on road signs.
const fontSans = Overpass({ subsets: ["latin"], variable: "--font-prose", display: "swap" });
const fontMono = Overpass_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });
// Overpass stretched tall, as lettering is when it is painted on a road (scripts/pavement-font.py).
const fontPave = localFont({ src: "../fonts/pavement.woff2", variable: "--font-pave", display: "swap", weight: "400", adjustFontFallback: false });

export const viewport: Viewport = {
  themeColor: "#080c11",
};

const SITE_DESCRIPTION =
  "Software engineer, and founder of CampusLoop, RUXs and SopKit. 153 pull requests merged in other people's projects in 12 months, 67 of them in OneBusAway and 10 in ORAS. B.Tech CSE at BIT Mesra, graduating in 2028.";

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: "Shaswat Raj: software engineer and founder",
    template: `%s | ${DATA.name}`,
  },
  description:
    SITE_DESCRIPTION,
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Shaswat Raj: software engineer and founder",
    description:
      SITE_DESCRIPTION,
    url: DATA.url,
    siteName: "Shaswat Raj",
    locale: "en_US",
    type: "profile",
    firstName: "Shaswat",
    lastName: "Raj",
    username: "playlikeboy",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shaswat Raj: software engineer and founder",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaswat Raj: software engineer and founder",
    description:
      SITE_DESCRIPTION,
    creator: "@SH20RAJ",
    images: ["/og.png"],
  },
  alternates: {
    canonical: DATA.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Shaswat Raj",
      alternateName: "SH20RAJ",
      url: "https://playlikeboy.github.io/",
      image: "https://playlikeboy.github.io/profile.jpg",
      jobTitle: "Software Engineer",
      description:
        SITE_DESCRIPTION,
      email: "sh20raj@gmail.com",
      nationality: "Indian",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Birla Institute of Technology, Mesra",
      },
      seeks: [
        {
          "@type": "Demand",
          name: "Google Summer of Code 2027 / LFX Mentorship",
        },
        {
          "@type": "Demand",
          name: "Software engineering, forward deployed engineering and DevOps internships and new-grad roles",
        },
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Python",
        "Cloudflare",
        "AI APIs",
        "MCP",
        "Go",
        "Rust",
        "PostgreSQL",
        "Redis",
        "Docker",
        "GitHub Actions",
        "Linux",
        "Observability",
        "Open Source",
        "RAG",
      ],
      sameAs: [
        "https://github.com/playlikeboy",
        "https://gitlab.com/SH20RAJ",
        "https://linkedin.com/in/sh20raj",
        "https://x.com/SH20RAJ",
        "https://www.youtube.com/@StackShade",
        "https://dev.to/sh20raj",
        "https://www.npmjs.com/~sh20raj",
        "https://codepen.io/sh20raj",
        "https://peerlist.io/sh20raj",
        "https://codolio.com/profile/sh20raj",
        "https://github.com/sh20raj-backup",
      ],
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Shaswat Raj",
    url: "https://playlikeboy.github.io/",
    author: {
      "@type": "Person",
      name: "Shaswat Raj",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${fontSans.variable} ${fontMono.variable} ${fontPave.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className={cn("min-h-dvh flex flex-col")}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="lights" disableTransitionOnChange>
          <Navbar />
          <main id="main" className="flex-1 print:pt-0">
            {children}
          </main>
          <Footer />
          <CommandPalette posts={getPostTitles()} />
          <MotionWatcher />
          <Headlight />
        </ThemeProvider>
      </body>
    </html>
  );
}
