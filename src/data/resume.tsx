import { Icons } from "@/components/icons";

export interface WorkExperience {
  company: string;
  title: string;
  start: string;
  end: string;
  description: string;
  href: string;
  badges: string[];
  logoUrl: string;
  location: string;
}

export interface Education {
  school: string;
  degree: string;
  start: string;
  end: string;
  href: string;
  logoUrl: string;
}

export const DATA = {
  name: "Shaswat Raj",
  initials: "SH",
  url: "https://playlikeboy.github.io",
  location: "Ranchi, India",
  locationLink: "https://www.google.com/maps/place/India",
  description:
    "Software engineer and open-source builder.",
  summary:
    "I'm Shaswat Raj, a CS undergrad at BIT Mesra. In the last year I've had 153 pull requests merged in open-source projects I don't maintain: 67 across six OneBusAway repos (GTFS parsing, realtime vehicle feeds and alerting, mostly in Go), 10 in ORAS, and others in Preact, Editor.js, Radix UI, Openverse, T3 Code and Kiwix/openZIM. More are in review at Kmesh, Svelte, Prometheus and Lexical.\n\nI also build and run my own ventures and side projects end to end, from CampusLoop and RUXs to SketchFlow, Daksha and RAJ.",
  avatarUrl: "https://gitlab.com/uploads/-/system/user/avatar/7770239/avatar.png",
  skills: [
    "Go",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Tailwind CSS",
    "Framer Motion",
    "PostgreSQL",
    "MongoDB",
    "AI/ML APIs",
    "Cloudflare",
    "Vercel",
    "Docker",
    "GitHub Actions",
    "REST APIs",
    "WebSockets",
    "Prisma",
    "SEO",
  ],
  navbar: [
    { href: "/", icon: "home", label: "Home" },
    { href: "/projects", icon: "briefcase", label: "Projects" },
    { href: "/#roles", icon: "briefcase", label: "Roles" },
    { href: "/story", icon: "notebook", label: "Story" },
    { href: "https://github.com/playlikeboy", icon: "github", label: "GitHub" },
    { href: "/resume", icon: "notebook", label: "Resume" },
  ],
  contact: {
    email: "sh20raj@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/playlikeboy",
        icon: "github",
        navbar: false,
      },
      GitHubDump: {
        name: "GitHub Dump",
        url: "https://github.com/sh20raj-dump",
        icon: "github",
        navbar: false,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/sh20raj",
        icon: "linkedin",
        navbar: true,
      },
      YouTube: {
        name: "YouTube",
        url: "https://www.youtube.com/@StackShade",
        icon: "youtube",
        navbar: false,
      },
      DevCommunity: {
        name: "Dev Community",
        url: "https://dev.to/sh20raj",
        icon: "devto",
        navbar: false,
      },
      Codepen: {
        name: "Codepen",
        url: "https://codepen.io/sh20raj",
        icon: "codepen",
        navbar: false,
      },
      Peerlist: {
        name: "Peerlist",
        url: "https://peerlist.io/sh20raj",
        icon: "peerlist",
        navbar: false,
      },
      Codolio: {
        name: "Codolio",
        url: "https://codolio.com/profile/sh20raj",
        icon: "globe",
        navbar: false,
      },
      NPM: {
        name: "NPM",
        url: "https://www.npmjs.com/~sh20raj",
        icon: "npm",
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:sh20raj@gmail.com",
        icon: "email",
        navbar: false,
      },
      ProductHunt: {
        name: "Product Hunt",
        url: "https://www.producthunt.com/@sh20raj",
        icon: "producthunt",
        navbar: false,
      },
      Apify: {
        name: "Apify",
        url: "https://apify.com/express_kingfisher",
        icon: "apify",
        navbar: false,
      },
      Razorpay: {
        name: "Support via Razorpay",
        url: "https://razorpay.me/@iamsh",
        icon: "globe",
        navbar: false,
      },
      PayPal: {
        name: "Support via PayPal",
        url: "https://paypal.me/sh20raj",
        icon: "globe",
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "ACM BIT Mesra (student chapter)",
      title: "Joint Secretary",
      start: "2026",
      end: "2027",
      location: "Ranchi, India",
      description:
        "Joint Secretary of the college's ACM student chapter for 2026–27. Built the chapter's student developer platform with verified identities and rankings.",
      href: "https://acm-bitmesra.github.io",
      badges: [],
      logoUrl: "",
    },
    {
      company: "Bitotsav '26 — BIT Mesra's annual fest",
      title: "Tech Lead",
      start: "2025",
      end: "2026",
      location: "Ranchi, India",
      description:
        "Led and built the full tech stack for a ~5,000-participant festival: website, QR entry and scanning that keeps working without network, team and points workflows, admin panel, and internal tools. Ran live operations through the event.",
      href: "/projects/bitotsav-2026",
      badges: ["Next.js", "PostgreSQL", "Redis", "Cloudflare"],
      logoUrl: "/projects/bitotsav-2026.svg",
    },
    {
      company: "Open source",
      title: "Contributor & maintainer",
      start: "2022",
      end: "Present",
      location: "Remote",
      description:
        "153 merged pull requests in others' projects in the last year, 67 of them across six OneBusAway repos (GTFS parsing, realtime feeds, alerting) and 10 in ORAS. Also merged in Preact, Editor.js, Radix UI, Openverse, T3 Code and Kiwix/openZIM; in review at Kmesh, Svelte, Prometheus and Lexical. Maintainer of SopKit and SopPlayer.",
      href: "/open-source",
      badges: ["TypeScript", "Go", "Code review"],
      logoUrl: "",
    },
    {
      company: "Bitotsav '25",
      title: "Web team",
      start: "2025",
      end: "2025",
      location: "Ranchi, India",
      description:
        "Built frontend for the fest website, improved its SEO, and created the QR-based entry management system used for scanning and security.",
      href: "https://www.linkedin.com/posts/sh20raj_bitotsav2025-bitmesra-webdevelopment-activity-7313430509747888128-vHg3",
      badges: ["Frontend", "QR", "SEO"],
      logoUrl: "",
    },
  ] as WorkExperience[],
  education: [
    {
      school: "Birla Institute of Technology, Mesra",
      degree: "B.Tech, Computer Science & Engineering",
      start: "",
      end: "Expected May 2028",
      href: "https://www.bitmesra.ac.in/",
      logoUrl: "",
    },
  ] as Education[],
  projects: [
    {
      title: "Google Gemini CLI (PR #20778)",
      href: "/projects/gemini-cli",
      dates: "2026",
      active: true,
      description:
        "Merged fix in Google's gemini-cli: cancelling a turn did not cancel the background chat-compression request. Traced where AbortSignal propagation stopped and threaded it through the execution and compression layers. Reviewed and merged upstream.",
      technologies: ["TypeScript", "Node.js", "Gemini API", "Open Source", "Streams"],
      links: [
        {
          type: "Case Study",
          href: "/projects/gemini-cli",
          icon: "globe",
        },
        {
          type: "Pull Request",
          href: "https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c",
          icon: "github",
        },
      ],
      image: "/projects/gemini-cli.svg",
      video: "",
    },
    {
      title: "SopKit (formerly 30tools)",
      href: "/projects/sopkit",
      dates: "2024 – Present",
      active: true,
      description:
        "Privacy-first suite of 605+ free online developer, image, PDF, and productivity tools running 100% client-side via WebAssembly. Scaled to 4.3M+ requests and 213K+ visits with zero server compute bills. Switched from 30tools.com to sopkit.github.io for sustainable, permanent open-source hosting.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "WebAssembly", "Web APIs", "Programmatic SEO"],
      links: [
        {
          type: "Case Study",
          href: "/projects/sopkit",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://sopkit.github.io/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/SopKit/sopkit.github.io",
          icon: "github",
        },
        {
          type: "30tools repo",
          href: "https://github.com/playlikeboy/30tools",
          icon: "github",
        },
      ],
      image: "https://sopkit.github.io/og-image.jpg",
      video: "",
    },
    {
      title: "Bitotsav '26 Tech Platform",
      href: "/projects/bitotsav-2026",
      dates: "2026",
      active: true,
      description:
        "Tech lead for a ~5,000-participant festival. Built the website, signed-QR entry scanning that works without network, team and points workflows, Redis-backed hot paths, the admin panel, and internal tools — then ran it live.",
      technologies: ["Next.js", "PostgreSQL", "Redis", "OpenAI", "Cloudflare", "QR Cryptography"],
      links: [
        {
          type: "Case Study",
          href: "/projects/bitotsav-2026",
          icon: "globe",
        },
        {
          type: "Proof",
          href: "https://www.linkedin.com/posts/sh20raj_bitotsav-2026-what-a-journey-what-a-responsibility-activity-7442608760193216512-Y_nn",
          icon: "globe",
        },
      ],
      image: "/projects/bitotsav-2026.svg",
      video: "",
    },
    {
      title: "CampusLoop",
      href: "https://campusloop.space/",
      dates: "2026 – Present",
      active: true,
      description:
        "Social network for college students: anyone can join, and a college email or GitHub Student Pack earns a verified tick. The directory lists 35,352 colleges in 199 countries. Five core surfaces: campus feed/confessions/polls, events, free courses & PYQs, batch chat, and streaks/Loop Points. Next.js 16, Neon Postgres, Drizzle, Upstash Redis, Cloudflare Workers (OpenNext) and three Android beta builds (Expo, Capacitor, TWA).",
      technologies: ["Next.js", "TypeScript", "Neon Postgres", "Drizzle ORM", "Upstash Redis", "Cloudflare Workers", "Expo", "Capacitor"],
      links: [
        {
          type: "Case Study",
          href: "/projects/campusloop",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://campusloop.space/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/campusloop",
          icon: "github",
        },
      ],
      image: "https://campusloop.space/og-image.png",
      video: "",
    },
    {
      title: "RUXs",
      href: "https://ruxs.in/",
      dates: "2026 – Present",
      active: true,
      description:
        "Operating layer for everyday household life (tiffins, 20L returnable water cans, milk and local services). Four surfaces (public site, household /app + private /c/[token] links, merchant ops portal, admin console) plus Capacitor Android wrapper, backed by integer-paise append-only ledgers, IST cutoffs, Postgres vendor-type triggers and Hyperdrive on Cloudflare Workers.",
      technologies: ["Next.js", "TypeScript", "Drizzle ORM", "Hyperdrive Postgres", "Cloudflare Workers", "Capacitor", "Playwright"],
      links: [
        {
          type: "Case Study",
          href: "/projects/ruxs",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://ruxs.in/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/ruxs",
          icon: "github",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "SketchFlow",
      href: "https://sketchflow.space/",
      dates: "2024 – Present",
      active: true,
      description:
        "Excalidraw canvas + BlockNote Markdown editor side by side. Every save writes an atomic multi-file commit via GitHub's Git Data Trees API to a repository you own, backed by 0ms user-partitioned IndexedDB drafts, live stroke contrast sync, Neon Postgres metadata, and Next.js 16 on Cloudflare Workers.",
      technologies: ["Next.js", "React 19", "Excalidraw", "BlockNote", "IndexedDB", "GitHub Git Data API", "Neon Postgres", "Cloudflare Workers"],
      links: [
        {
          type: "Case Study",
          href: "/projects/sketchflow",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://sketchflow.space/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/sketchflow",
          icon: "github",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "RAJ — Calcutta 1940",
      href: "https://raj.campusloop.space/",
      dates: "2026",
      active: true,
      description:
        "Open-world 3D crime story set in 1940 Calcutta playable directly in desktop and mobile browsers: 36 missions across 7 chapters, 15 historical districts, period vehicles, trams, boats, weather and ambient occlusion built from scratch in JavaScript, Three.js (r187) and postprocessing on Cloudflare Workers.",
      technologies: ["JavaScript", "Three.js", "WebGL", "postprocessing", "n8ao", "esbuild", "Cloudflare Workers"],
      links: [
        {
          type: "Case Study",
          href: "/projects/raj",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://raj.campusloop.space/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/RAJ",
          icon: "github",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "NetScopeX",
      href: "https://github.com/playlikeboy/netscopex",
      dates: "2026 – Present",
      active: true,
      description:
        "Distributed observability & reliability engineering platform — metrics, traces and reliability intelligence for modern infrastructure, built with strict TypeScript and PostgreSQL.",
      technologies: ["TypeScript", "PostgreSQL", "Observability", "Distributed Systems", "Reliability Engineering"],
      links: [
        {
          type: "Source",
          href: "https://github.com/playlikeboy/netscopex",
          icon: "github",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Daksha (formerly Debo)",
      href: "https://daksha.life",
      dates: "2025 – Present",
      active: true,
      description:
        "Daksha (formerly Debo): a friendly assistant that remembers your life. Keep a journal by writing, voice or video, then ask questions about your own life and get answers with links to the entries used. Also voice calls via LiveKit, custom people, connected apps with approval, reminders, bring-your-own-keys, and an Android app built solo end to end.",
      technologies: ["TypeScript", "Hono", "Expo / React Native", "LiveKit", "Neon Postgres", "Cloudflare Workers", "Vector Search"],
      links: [
        {
          type: "Case Study",
          href: "/projects/daksha",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://daksha.life",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/daksha",
          icon: "github",
        },
        {
          type: "Android app",
          href: "https://github.com/playlikeboy/daksha/releases/latest/download/daksha.apk",
          icon: "github",
        },
      ],
      image: "https://ph-files.imgix.net/cfa307d8-4afb-4bc7-934a-7ab7cf316aa7.png",
      video: "",
    },
    {
      title: "IndexFast",
      href: "https://indexfast.co",
      dates: "2025",
      active: true,
      description:
        "Finds pages search engines haven't picked up and submits them through official channels (IndexNow, Bing Webmaster, Search Console). Agent-native: an authenticated MCP server, REST API and an npm CLI over one core, with an hourly Cloudflare Worker cron draining the submission queue.",
      technologies: ["Next.js", "TypeScript", "Cloudflare Workers", "Neon Postgres", "Drizzle ORM", "IndexNow API", "Bing API", "MCP"],
      links: [
        {
          type: "Case Study",
          href: "/projects/indexfast",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://indexfast.co",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/indexfast",
          icon: "github",
        },
      ],
      image: "https://indexfast.co/og-image.png",
      video: "",
    },
    {
      title: "MCP Pure",
      href: "https://mcppure.shraj.workers.dev/",
      dates: "2025",
      active: true,
      description:
        "An open-source hub for high-performance Model Context Protocol (MCP) servers. Built with Hono and Bun, deployed on Cloudflare Workers, and designed to serve as a lightweight registry for MCP infrastructure.",
      technologies: ["TypeScript", "Hono", "Bun", "MCP", "Cloudflare Workers"],
      links: [
        {
          type: "Website",
          href: "https://mcppure.shraj.workers.dev/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/shade-solutions-mcp-pure",
          icon: "gitlab",
        },
      ],
      image: "https://mcppure.shraj.workers.dev/og-image.png",
      video: "",
    },
    {
      title: "Tomato Player",
      href: "https://playlikeboy.github.io/tomato-player/",
      dates: "Nov 2026 – Present",
      active: true,
      description:
        "Open-source HTML5 video player published as 25 small npm packages: a core, 9 skins, 8 plugins, HLS and DASH providers, and React, Vue and Svelte bindings.",
      technologies: ["TypeScript", "HTML5 Video", "npm", "React", "Vue", "Svelte", "Open Source"],
      links: [
        { type: "Website", href: "https://playlikeboy.github.io/tomato-player/", icon: "globe" },
        { type: "Source", href: "https://github.com/playlikeboy/tomato-player", icon: "github" },
        { type: "npm", href: "https://www.npmjs.com/package/tomato-player", icon: "globe" },
      ],
      image: "",
      video: "",
    },
    {
      title: "SopPlayer",
      href: "/projects/sopplayer",
      dates: "2024 – Present",
      active: true,
      description:
        "Lightweight (<40KB), zero-dependency HTML5 video player with themes and Picture-in-Picture, served from jsDelivr (1.18M+ requests and 38GB+ bandwidth, self-reported from jsDelivr stats).",
      technologies: ["JavaScript", "HTML5 Video", "Web APIs", "jsDelivr", "Open Source"],
      links: [
        {
          type: "Case Study",
          href: "/projects/sopplayer",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/Sopplayer",
          icon: "github",
        },
        {
          type: "Proof",
          href: "https://www.linkedin.com/posts/sh20raj_sopplayer-html5videoplayer-opensourcelove-activity-7279897143249715201-4gO6",
          icon: "globe",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "AlgoForge",
      href: "https://algoforge.shraj.workers.dev/",
      dates: "2026",
      active: true,
      description:
        "A self-hosted coding interview preparation platform built to make DSA practice searchable and structured at scale. Pattern-based learning paths, curated collections (Blind 75, Grind 169), multi-language solutions, and SEO-optimized content for organic discovery.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "SEO", "Cloudflare Workers"],
      links: [
        {
          type: "Website",
          href: "https://algoforge.shraj.workers.dev/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/algoforge",
          icon: "github",
        },
      ],
      image: "/projects/algoforge.png",
      video: "",
    },
    {
      title: "OmniAudit-GEO",
      href: "https://omniaudit-geo.onrender.com/",
      dates: "2026 – Present",
      active: true,
      description:
        "Adobe University Hackathon 2026 entry (team of two, reached Round 3). Audits how visible a brand is to AI search engines and agents, and turns the findings into a readiness score; CLI, FastAPI service and Streamlit app.",
      technologies: ["Python", "FastAPI", "Streamlit", "AI Search", "GEO"],
      links: [
        {
          type: "Website",
          href: "https://omniaudit-geo.onrender.com/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/omniaudit",
          icon: "github",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "RUXs",
      href: "https://ruxs.in",
      dates: "2026 – Present",
      active: true,
      description:
        "Replaces a tiffin or water-can vendor's WhatsApp chats and paper khata: daily skip-or-confirm with a locked cutoff count, driver run sheets, a shared ledger and one monthly UPI bill. Household app, merchant panel and admin console on Cloudflare Workers.",
      technologies: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL", "Cloudflare Workers", "Playwright"],
      links: [
        {
          type: "Case Study",
          href: "/projects/ruxs",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://ruxs.in",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/ruxs",
          icon: "github",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "ScriptlyStore",
      href: "https://scriptly.store",
      dates: "2026 – Present",
      active: true,
      description:
        "Edge-rendered marketplace for production-ready code. Downloads stream only after a verified purchase; Razorpay checkout recomputes prices server-side (USD cents to INR paise); AES-256-GCM payment links and an agent/MCP API.",
      technologies: ["Next.js", "TypeScript", "Cloudflare Workers", "Neon Postgres", "Drizzle ORM", "Razorpay"],
      links: [
        {
          type: "Case Study",
          href: "/projects/scriptly",
          icon: "globe",
        },
        {
          type: "Website",
          href: "https://scriptly.store",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/scriptly.store",
          icon: "github",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Solus",
      href: "https://solus.shraj.workers.dev",
      dates: "2025 – Present",
      active: true,
      description:
        "A privacy-first personal social network with no followers, no likes, and no algorithmic feed. Built on Hono, Cloudflare Workers, Neon, Drizzle, and R2 for a clean, end-to-end encrypted, single-user experience.",
      technologies: ["Hono", "Cloudflare Workers", "Neon", "Drizzle", "R2", "TypeScript"],
      links: [
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/solus",
          icon: "gitlab",
        },
      ],
      image: "https://solus.shraj.workers.dev/og-image.png",
      video: "",
    },
    {
      title: "CodeVisualizer",
      href: "https://gitlab.com/SH20RAJ/codevisualiser",
      dates: "2025",
      active: true,
      description:
        "An open-source tool that turns LeetCode-style problems into animated, step-by-step visualizations. Built with a three-file contributor pattern so others can add new problems without touching the core engine.",
      technologies: ["Next.js", "TypeScript", "Data Structures", "Open Source"],
      links: [
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/codevisualiser",
          icon: "gitlab",
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Dhwani — college Music Society",
      href: "https://dhwanibitmesra.in",
      dates: "2026",
      active: true,
      description:
        "Full-stack landing page for Dhwani, the music society of college. Built end to end with a studio/broadcast aesthetic, motion-rich hero carousel, scroll animations, marquees, and recording-console UI language for NAAD'26. Engineered the frontend and backend with a heavy focus on UI/UX and micro-interactions.",
      technologies: ["Next.js", "TypeScript", "UI/UX", "Framer Motion", "Animations", "Landing Page", "Tailwind CSS", "Cloudflare"],
      links: [
        {
          type: "Website",
          href: "https://dhwanibitmesra.in",
          icon: "globe",
        },
      ],
      image: "/images/dhwani-poster.jpg",
      video: "",
    },
    {
      title: "Unstory",
      href: "https://unstory.app",
      dates: "2024",
      active: true,
      description:
        "Strategic intelligence platform tracking AI, markets, and power shifts. Deciphers complex trends for high-agency professionals, founders, and operators through deep analysis and structured tracking.",
      technologies: ["Next.js", "Tailwind CSS", "AI", "PostgreSQL", "SEO"],
      links: [
        {
          type: "Website",
          href: "https://unstory.app",
          icon: "globe",
        },
      ],
      image: "https://unstory.app/og-image.png",
      video: "",
    },
    {
      title: "Storix",
      href: "https://storix.linespedia.com",
      dates: "2026",
      active: true,
      description:
        "A modern, mobile-first, swipe-based text story platform. It brings the addictive vertical swipe UX of TikTok and Shorts into the world of text-based storytelling and immersive experiences.",
      technologies: ["Next.js", "TypeScript", "Cloudflare", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://storix.linespedia.com",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/unstory-app/storix",
          icon: "github",
        },
      ],
      image: "https://storix.linespedia.com/og-image.png",
      video: "",
    },
  ],
  projectsDump: [
    {
      title: "Kishan AI",
      href: "https://kishanai.strivio.world",
      dates: "2025",
      active: true,
      description:
        "An AI-powered Telegram/Web assistant for farmers. Shortlisted in AICTE Productization Fellowship (APF) 2025 (Top 500 across India). Features crop disease diagnosis using computer vision, weather insights, mandi prices, and government scheme recommendations.",
      technologies: ["Python", "AI/ML", "Computer Vision", "Telegram Bot", "React", "Next.js"],
      links: [
        {
          type: "Website",
          href: "https://kishanai.strivio.world",
          icon: "globe",
        },
      ],
      image: "https://kishanai.strivio.world/_next/image?url=%2Fog-image.png&w=1920&q=75",
      video: "",
    },
    {
      title: "FormGuard",
      href: "https://formguard.unstory.app",
      dates: "2025",
      active: true,
      description:
        "A lightweight form protection and validation tool for developers. Public forms get spam, abuse, and invalid submissions — FormGuard provides a simple protection layer for validating and securing form submissions without heavy dependencies.",
      technologies: ["Next.js", "Node.js", "APIs", "Validation", "Security"],
      links: [
        {
          type: "Website",
          href: "https://formguard.unstory.app",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/formguard",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/formguard/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "NotesFlow",
      href: "https://notesflow.pages.dev",
      dates: "2024",
      active: true,
      description:
        "A privacy-focused note-taking application with a beautiful interface. Features local storage, import/export capabilities, dark mode, and offline-first PWA support. No account required — your notes stay on your device.",
      technologies: ["Next.js", "React", "LocalStorage", "PWA", "TypeScript"],
      links: [
        {
          type: "Website",
          href: "https://notesflow.pages.dev",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/notesflow",
          icon: "gitlab",
        },
      ],
      image: "https://i.ibb.co/twghXwLL/Screenshot-2025-05-22-at-9-33-08-AM.png",
      video: "",
    },
    {
      title: "Reflecto",
      href: "https://reflecto.netlify.app/",
      dates: "2024",
      active: true,
      description:
        "A minimal yet smart daily reflection app designed for busy users. Features AI-curated questions, voice journaling, mood tracking, and personalized insights that evolve with you over time.",
      technologies: ["React", "Next.js", "AI", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://reflecto.netlify.app/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/reflecto",
          icon: "gitlab",
        },
      ],
      image: "https://i.ibb.co/1tDkptVS/Screenshot-2025-05-22-at-9-38-58-AM.png",
      video: "",
    },
    {
      title: "Sopplayer",
      href: "https://sh20raj.gitlab.io/Sopplayer/players/",
      dates: "2020 - Present",
      active: true,
      description:
        "A sleek and feature-rich HTML5 video player integration. Enhances standard video elements with custom skinning, intuitive controls, and cross-browser compatibility. Distributed via jsDelivr CDN.",
      technologies: ["HTML5", "CSS3", "JavaScript", "jsDelivr", "Open Source"],
      links: [
        {
          type: "Website",
          href: "https://sh20raj.gitlab.io/Sopplayer/players/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://github.com/playlikeboy/Sopplayer",
          icon: "github",
        },
      ],
      image: "https://1.bp.blogspot.com/-MXdsGGbh59A/X-cM2B2eQ6I/AAAAAAAAAZU/KLEP-6BI85gMXR-7NjBWIdxnCKyIaNzbACLcBGAsYHQ/w640-h361/sopplayer.JPG",
      video: "",
    },
    {
      title: "AudiPlay",
      href: "https://sh20raj.gitlab.io/AudiPlay/",
      dates: "2020 – Present",
      active: true,
      description:
        "Lightweight, zero-dependency HTML5 audio player library and custom <audio-player> web component with responsive CSS skins, scrub/volume controls, and CDN delivery via jsDelivr.",
      technologies: ["JavaScript", "HTML5 Audio", "CSS3", "Web Components", "Open Source"],
      links: [
        {
          type: "Website",
          href: "https://sh20raj.gitlab.io/AudiPlay/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/AudiPlay",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/AudiPlay/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "SocialScribe",
      href: "https://socialscribe.pages.dev",
      dates: "2024",
      active: true,
      description:
        "An AI-powered tool that creates tailored social media posts, comments, and direct messages with customizable tone, formality, and platform-specific adjustments for LinkedIn, Twitter, and Facebook.",
      technologies: ["React", "Next.js", "Gemini AI", "JavaScript", "CSS"],
      links: [
        {
          type: "Website",
          href: "https://socialscribe.pages.dev",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/SocialScribe",
          icon: "gitlab",
        },
      ],
      image: "https://i.ibb.co/8ng5N1Yz/Screenshot-2025-05-22-at-9-47-10-AM.png",
      video: "",
    },
    {
      title: "AayeChup",
      href: "https://aayechup.shade.cool",
      dates: "2024",
      active: true,
      description:
        "An AI voice conversation platform that enables natural voice interactions with multiple AI personalities, creating an experience similar to a phone call with high-quality voice processing and real-time responses.",
      technologies: ["Next.js", "TypeScript", "OpenAI Whisper", "ElevenLabs", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://aayechup.shade.cool",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/aayechup",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/aayechup/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "Scaleboard",
      href: "https://scaleboard.org",
      dates: "2024",
      active: true,
      description:
        "An all-in-one platform for indie hackers and startup founders to showcase projects, track metrics with verified analytics, and build in public with full transparency and customization options.",
      technologies: ["Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Stripe API"],
      links: [
        {
          type: "Website",
          href: "https://scaleboard.org",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/scaleboard",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/scaleboard/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "PeerDrop",
      href: "https://peerdrop.pages.dev/",
      dates: "2024",
      active: true,
      description:
        "A privacy-focused, peer-to-peer file sharing app that enables secure, serverless file transfers. Files are end-to-end encrypted via WebRTC and never touch any third-party server.",
      technologies: ["WebRTC", "JavaScript", "Socket.io", "Tailwind CSS"],
      links: [
        {
          type: "Website",
          href: "https://peerdrop.pages.dev/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/peerdrop",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/peerdrop/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "CodeSeek",
      href: "https://marketplace.visualstudio.com/items?itemName=sh20raj.codeseek-shade",
      dates: "2024",
      active: true,
      description:
        "AI-powered coding assistant for VS Code with DeepSeek integration. Features intelligent code completion, chat assistance, name suggestions, and README generation for a supercharged coding workflow.",
      technologies: ["JavaScript", "VS Code API", "DeepSeek AI", "Extensions"],
      links: [
        {
          type: "Website",
          href: "https://marketplace.visualstudio.com/items?itemName=sh20raj.codeseek-shade",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/CodeSeek",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/CodeSeek/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "MarkMind Editor",
      href: "https://npmjs.com/package/markmind-editor",
      dates: "2024",
      active: true,
      description:
        "A Notion-style WYSIWYG editor with AI-powered autocompletion built on Tiptap. Includes rich text editing with Markdown support, slash commands, bubble menus, image handling, tables, and customizable themes. Published on npm.",
      technologies: ["TypeScript", "React", "Next.js", "Tiptap", "AI"],
      links: [
        {
          type: "Website",
          href: "https://npmjs.com/package/markmind-editor",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/markmind-editor",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/markmind-editor/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "Waitlist.js",
      href: "https://waitlist-js.vercel.app/",
      dates: "2024",
      active: true,
      description:
        "A SaaS platform that transforms traditional waitlists into growth engines by combining AI-powered engagement, viral referral systems, and psychological triggers to help businesses build anticipation and maximize conversions.",
      technologies: ["TypeScript", "JavaScript", "React", "API", "Analytics"],
      links: [
        {
          type: "Website",
          href: "https://waitlist-js.vercel.app/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/waitlist.js",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/waitlist.js/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "TubeSonic",
      href: "https://gitlab.com/SH20RAJ/TubeSonic/releases",
      dates: "2024",
      active: true,
      description:
        "A lightweight, blazing-fast desktop app built with Tauri and React for downloading YouTube videos and audio in various quality options with a beautiful glass morphism UI design.",
      technologies: ["Tauri", "React", "Rust", "yt-dlp", "JavaScript"],
      links: [
        {
          type: "Website",
          href: "https://gitlab.com/SH20RAJ/TubeSonic/releases",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/TubeSonic",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/TubeSonic/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "OpenDictionaryAPI",
      href: "https://api.dictionaryapi.dev/",
      dates: "2022",
      active: true,
      description:
        "A free, open-source dictionary API that aggregates data from multiple reputable sources, providing comprehensive word definitions, examples, etymology, synonyms, and translations in a clean, consistent format.",
      technologies: ["JavaScript", "Node.js", "Web Scraping", "API Development", "Data Aggregation"],
      links: [
        {
          type: "Website",
          href: "https://api.dictionaryapi.dev/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/OpenDictionaryAPI",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/OpenDictionaryAPI/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "SafeStore",
      href: "https://www.npmjs.com/package/@sh20raj/safestore",
      dates: "2023",
      active: true,
      description:
        "An advanced client-side storage library with AES-256 encryption for secure data storage in web applications. Features automatic encryption/decryption, configurable security options, and support for LocalStorage and IndexedDB.",
      technologies: ["JavaScript", "Cryptography", "LocalStorage", "Web Security", "IndexedDB"],
      links: [
        {
          type: "Website",
          href: "https://www.npmjs.com/package/@sh20raj/safestore",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/SafeStore",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/SafeStore/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "Create TanStack App",
      href: "https://www.npmjs.com/package/create-tanstack-app",
      dates: "2023",
      active: true,
      description:
        "A CLI tool for instantly setting up fully configured TanStack projects with React Query, React Router, and TanStack Table. Features template selection, TypeScript/JavaScript options, and automatic dependency installation.",
      technologies: ["JavaScript", "Node.js", "CLI Tools", "TanStack", "React"],
      links: [
        {
          type: "Website",
          href: "https://www.npmjs.com/package/create-tanstack-app",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/create-tanstack-app",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/create-tanstack-app/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "YouTube Remote Uploader",
      href: "https://gitlab.com/SH20RAJ/youtube-remote-uploader/releases",
      dates: "2024",
      active: true,
      description:
        "A tool that automates downloading videos from remote URLs and uploading them to YouTube using the Data API. Perfect for batch processing and scheduled uploads using GitHub Actions with comprehensive metadata management.",
      technologies: ["Python", "YouTube API", "GitHub Actions", "Automation", "Batch Processing"],
      links: [
        {
          type: "Website",
          href: "https://gitlab.com/SH20RAJ/youtube-remote-uploader/releases",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/youtube-remote-uploader",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/youtube-remote-uploader/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "Sequence Game",
      href: "https://sequence.pages.dev/",
      dates: "2024",
      active: true,
      description:
        "An online multiplayer Sequence card game with real-time gameplay, room creation, and persistence with MongoDB. Features a love-themed design with special animations for couples.",
      technologies: ["TypeScript", "Next.js", "MongoDB", "Socket.io", "Prisma"],
      links: [
        {
          type: "Website",
          href: "https://sequence.pages.dev/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/sequence-game",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/sequence-game/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "Image BG Remover",
      href: "https://bg-rem.streamlit.app/",
      dates: "2023",
      active: true,
      description:
        "A web application that removes backgrounds from images using OpenCV's segmentation methods, featuring an intuitive interface for uploading, processing, and downloading images with transparent backgrounds.",
      technologies: ["Python", "OpenCV", "Streamlit", "NumPy", "Image Processing"],
      links: [
        {
          type: "Website",
          href: "https://bg-rem.streamlit.app/",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/image-bg-remover",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/image-bg-remover/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
    {
      title: "Sanskrit",
      href: "https://www.npmjs.com/package/@sh20raj/sanskrit",
      dates: "2023",
      active: true,
      description:
        "A comprehensive JavaScript library for Sanskrit text processing and transliteration with support for Devanagari to Latin conversions, grammatical analysis, and sandhi rules. Published on npm.",
      technologies: ["JavaScript", "NLP", "Linguistics", "Transliteration", "Unicode"],
      links: [
        {
          type: "Website",
          href: "https://www.npmjs.com/package/@sh20raj/sanskrit",
          icon: "globe",
        },
        {
          type: "Source",
          href: "https://gitlab.com/SH20RAJ/sanskrit",
          icon: "gitlab",
        },
      ],
      image: "https://socialify.git.ci/SH20RAJ/sanskrit/image?description=1&font=Inter&language=1&name=1&owner=1&pattern=Solid&theme=Auto",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Collegiate Hackathons & Innovation Challenges",
      dates: "2023 – 2025",
      location: "India",
      description:
        "Active builder across university hackathons and open-source challenges, shipping rapid prototypes in AI developer tooling, automation pipelines, and modern web applications.",
      image: "/projects/hackathon.svg",
      links: [
        {
          type: "Profile",
          href: "https://linkedin.com/in/sh20raj",
          icon: "linkedin",
        },
      ],
    },
    {
      title: "AICTE Productization Fellowship (APF) 2025",
      dates: "May - July 2025",
      location: "Ranchi, Jharkhand",
      description:
        "Shortlisted in Round 1 (Top 500 across India). Developed Kishan AI, an AI-powered Telegram Assistant for farmers with crop disease diagnosis, weather insights, and mandi prices.",
      image: "/projects/apf-2025.svg",
      links: [],
    },
    {
      title: "Apify Hackathon Winner",
      dates: "2025",
      location: "Online",
      description:
        "Won $100 in the Apify web scraping hackathon. Built a production-ready scraping actor using Apify SDK for automated data extraction from web platforms.",
      links: [
        {
          type: "Profile",
          href: "https://apify.com/express_kingfisher",
          icon: "globe",
        },
      ],
    },
    {
      title: "BIT Mesra — B.Tech, Computer Science",
      dates: "Expected 2028",
      location: "Ranchi, India",
      description:
        "Bachelor of Technology in Computer Science. Active in hackathons, open source, and product building.",
      links: [],
    },
  ],
};
