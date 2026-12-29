# LinkedIn rewrite: linkedin.com/in/sh20raj

Headline, About, Experience and Featured were updated on 30 December 2026 to match the portfolio. Every number is sourced on https://playlikeboy.github.io/proof.

**Status: draft built from verified sources (resume, portfolio, GitHub).** LinkedIn needs a login, so I couldn't read your current
headline, About or experience. The before/after audit and the buzzword scan need your current text. Paste a "Save to PDF" export or the
section text, and I'll score it and tighten these blocks against it. Everything below sticks to facts verified in this audit; nothing is invented.

One thing to check first: your post URLs use two different slugs, `linkedin.com/posts/sh20raj_…` and
`linkedin.com/posts/shaswatraj_…` (the Bitotsav post in the old README). If you changed your custom URL, make sure
`linkedin.com/in/sh20raj` still resolves, because the resume, site and README all point there.

## Audit of the live profile (2026-11-12)

Read via the LinkedIn API through Composio (connection removed afterwards). The API returns only name, headline, photo and URL; Experience, About and Skills need the "Save to PDF" export or a public-profile read (Composio's scraper was out of credits).

**Current headline (145 chars):**
`CSE @ BIT Mesra - ACM JS | Building CampusLoop 🚀 & Shipping Web Products | Full-Stack Developer | AI + SaaS | Open Source | Community Builder`

| Check | Finding | Fix |
|---|---|---|
| Positioning | Says Full-Stack / AI + SaaS; resume, site and README now say SDE / DevOps | Use headline A below |
| Proof | No proof a stranger can check (no gemini-cli, Kmesh, Bitotsav numbers) | Put one checkable item in the headline |
| "ACM JS" | Recruiters won't decode "JS" (reads as JavaScript) | Spell out "Joint Secretary, ACM BIT Mesra" |
| Vague words | "Shipping Web Products", "Community Builder", "AI + SaaS" are not searchable proof | Replace with role keywords + evidence |
| Emoji | 🚀 adds nothing and breaks some ATS/LinkedIn search snippets | Drop |
| Former name | Profile has a "former name" field set to "Sh" | Settings → Name → clear "Former name" |
| URL | Custom URL `sh20raj` resolves; post slugs also show `shaswatraj_` | Keep `sh20raj` |

**Items to add to the Experience section** (all now on the resume and in /proof):
- Joint Secretary, ACM BIT Mesra — 2026–27
- Bitotsav — Web team (2025), Tech Lead (2026)
- Adobe University Hackathon 2026 — reached Round 3 with OmniAudit-GEO (Honors & awards)

---

## Headline (≤220 characters)

**A, recommended:**
```
Software Engineer | 153 PRs merged in open source this year (OneBusAway, ORAS, Gemini CLI) | Founder, CampusLoop | Tech Lead, Bitotsav '26 | BIT Mesra CSE '28
```

**B, for platform and DevOps roles:**
```
Software Engineer | Go · DevOps · Platform | 10 PRs merged in ORAS (CNCF), 67 in OneBusAway | Built SopKit: 4.3M requests in 30 days | BIT Mesra CSE '28
```

**C, for startups:**
```
Founder and Software Engineer | CampusLoop, RUXs, SopKit | 153 PRs merged in open source this year | Tech Lead, Bitotsav '26 | BIT Mesra CSE '28
```

Start with A. It has the job title recruiters search for, then something they can check. Use B or C while most of what you apply to is that kind of role.

---

## About (first person)

```
I build and run my own products, and fix bugs in software I don't maintain.

In the last year, maintainers merged 153 of my pull requests. 67 are in OneBusAway, the software behind public transit apps, where I cut one arrivals request from 426 database queries to 176. Ten are in ORAS, a CNCF project. Others are in Preact, Editor.js and Google's Gemini CLI.

I was Tech Lead for Bitotsav '26, BIT Mesra's festival. I led and built the platform for about 5,000 participants, with entry passes the scanner can check when there is no mobile signal, and ran it live through the event.

I founded eight products and I'm the only engineer on each: CampusLoop, a social app for college students; RUXs, one app for a neighbourhood; SopKit, 1,014 free browser tools that served 4.3 million requests in one 30-day window; and five more.

I work in TypeScript, Go, Python and SQL. I'm studying Computer Science at BIT Mesra, graduating in 2028, and looking for internships and new-grad roles in software, full-stack, AI, forward deployed or platform engineering, in India or remote.

Every number here has a source you can check: playlikeboy.github.io/proof
sh20raj@gmail.com
```

---

## Experience (titles and dates match the resume word for word)

```
Tech Lead
Bitotsav '26 — BIT Mesra annual festival · Volunteer / Leadership
2025 – 2026 · Ranchi, India

• Led and built the tech platform for ~5,000 participants: website, registration, team workflows, points system, admin panel and internal tools.
• Built signed-QR entry verification with a scanner that keeps working in no-network zones; Redis in front of PostgreSQL for hot paths.
• Ran live operations through the festival.
Skills: Next.js · PostgreSQL · Redis · Cloudflare
```

```
Joint Secretary
ACM BIT Mesra (student chapter)
2026 – 2027 · Ranchi, India

• Built the chapter's student developer platform with verified identities and rankings (acm-bitmesra.github.io #3, merged).
```

```
Open Source Contributor
OneBusAway, ORAS, Gemini CLI and others · Self-employed
2026 – Present · Remote

• OneBusAway (67 merged): cut one arrivals request from 426 SQL queries to 176, and fixed trips matched to the wrong day when the clocks change.
• ORAS, a CNCF project (10 merged): fixed registry mirrors being asked for the wrong path.
• Google Gemini CLI: cancelling a turn now also stops its background request.
• Editor.js and Preact: kept formatting when a block is converted, and corrected input types.
Skills: Go · TypeScript · SQL · Git
```

```
Founder and Software Engineer
CampusLoop, RUXs, SopKit and others · Self-employed
(your start date) – Present · Ranchi, India

• Design, build and run eight products alone, including billing and support.
• SopKit: 1,014 free browser tools. Served 4.3M requests and 213K visits in one 30-day window.
• CampusLoop: social app for college students, on web with an Android beta. The directory lists 35,352 colleges in 199 countries.
Skills: Next.js · TypeScript · PostgreSQL · Cloudflare Workers
```

Also add CampusLoop, RUXs, SopKit, IndexFast and Kishan AI under **Projects**, each with the live link and the one-line description from the resume.

**Education:** Birla Institute of Technology, Mesra — Bachelor of Technology, Computer Science & Engineering — 2024 – 2028 (use your real start year). Add CGPA if it's 7.5 or higher.

**Honors:** AICTE Productization Fellowship 2025 — national Top 500 (Kishan AI). Apify hackathon prize.

---

## Featured (in this order)

1. **Link:** https://playlikeboy.github.io — "Portfolio, with a page of evidence each for SDE, FDE and DevOps roles"
2. **Link:** https://github.com/google-gemini/gemini-cli/pull/20778 — "Merged fix in Google's gemini-cli"
3. **Link:** https://playlikeboy.github.io/projects/sopkit — "SopKit: 1,014 free tools, 4.3M requests in 30 days"
4. **Post:** your Bitotsav '26 post (activity 7442608760193216512)

---

## Skills (top 50, ordered by recruiter search value for SDE / DevOps; only skills your work shows)

```
Software Development, TypeScript, JavaScript, Go (Programming Language), Python, Node.js, React.js, Next.js, PostgreSQL, Redis,
SQL, Docker, Linux, GitHub Actions, Continuous Integration and Continuous Delivery (CI/CD), Git, REST APIs, Data Structures,
Algorithms, C++, Rust (Programming Language), Cloudflare Workers, Web Development, Back-End Web Development, Full-Stack Development,
Open-Source Software, Debugging, Unit Testing, Jest, Bash, Shell Scripting, WebSockets, Express.js, Hono, FastAPI, Drizzle ORM,
Large Language Models (LLM), Retrieval-Augmented Generation (RAG), Model Context Protocol, OpenAI API, Vector Databases,
WebAssembly, Tailwind CSS, Search Engine Optimization (SEO), Technical Writing, GitLab CI, Distributed Tracing, Service Mesh,
Observability, Problem Solving
```
Pin these three: **Software Development**, **Go**, **CI/CD**.

---

## Custom URL, banner, Open to Work

- **Custom URL:** keep `linkedin.com/in/sh20raj`, because it's printed on the resume and linked everywhere. Don't change it during a job search.
- **Banner (1584×396):** plain dark background; left side: "Software Engineer · SDE · DevOps · Open Source"; right side: three small proof lines
  ("Merged: gemini-cli · MoFA · Preact", "~5,000-person festival platform", "playlikeboy.github.io"). No stock imagery.
- **Open to Work:** set to **Recruiters only**, not the public green frame. Job titles: Software Engineer Intern, Software Development Engineer,
  DevOps Engineer, Platform Engineer, Site Reliability Engineer, Forward Deployed Engineer. Locations: Bengaluru, Hyderabad, Pune, Gurugram, Remote.
  Start date: "Flexible". Employment types: Internship, Full-time.
