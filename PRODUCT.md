# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and engineering hiring managers screening Shaswat Raj for SDE, forward-deployed and DevOps/platform internships and new-grad roles, in India and remote. They arrive from a resume link, a LinkedIn profile or a GitHub profile, usually on a laptop between other candidates, with 30 to 90 seconds to decide whether to keep reading. Many open the site to check something the resume claims.

Secondary: open-source maintainers and engineers who land from a pull request, issue or the GitHub profile and want to know who this contributor is.

## Product Purpose

A personal portfolio whose only job is hiring. It must let a reviewer verify, fast, that Shaswat reads unfamiliar codebases, finds root causes and gets fixes past maintainers, and that he builds and runs software real people use. Success: a reviewer can name his strongest proof after one screen and reach any source behind a claim in one click.

(Confirmed 2026-11-11: freelance and agency pages are out of scope and removed.)

## Positioning

Founder and engineer. The home page opens with the products he founded and runs alone (CampusLoop, RUXs, SopKit, IndexFast and others), shown by real screenshots, then with work in code he does not own: merged pull requests in OneBusAway, ORAS, Editor.js, openZIM, gemini-cli, MoFA and Preact, each linked to its public PR or commit. Leadership (Tech Lead of Bitotsav '26, Joint Secretary of ACM BIT Mesra) follows. (Changed 2026-12-29 with the redesign; before that the site led with patches.)

## Operating Context

- Static Next.js export on GitHub Pages, deployed by GitHub Actions on push to main and mirrored to GitLab.
- Reviewers move between this site, `/resume.pdf`, github.com/playlikeboy and LinkedIn.
- Routes that matter: home, `/open-source` (every merged and open pull request), `/roles/{sde,ai,fullstack,founding,fde,devops}` (one evidence page per target role), `/bugs`, `/proof`, `/status`, `/projects` and case studies, `/resume`, `/story`, `/blog` (write-ups, plus Dev.to posts under their original dates), `/timeline` (merges, posts and launches by day). `/ride` is a small game and is only for fun.
- The résumé PDFs are typeset with LaTeX from the same text as `/resume` (`src/data/resume-variants.ts`, `scripts/resume-pdf.mjs`); each must stay one A4 page.

## Capabilities and Constraints

- No backend. Data lives in `src/data/*.ts`; `/status` reads JSON from the repo's `status` branch at runtime.
- Must work with JavaScript disabled for all content except the status page, the command palette, post search and the game.
- Old URLs of removed pages must not 404 for people holding old links.

## Brand Commitments

- Name: Shaswat Raj. Handles: playlikeboy (GitHub, site), sh20raj (LinkedIn, Peerlist, email, npm, Dev.to).
- Voice: plain, specific, first person, numbers with their source. No hype words.
- Visual system: road signs, recorded in `DESIGN.md`. The earlier Duolingo-like and mail-archive systems are retired.

## Evidence on Hand

- Upstream PRs and issues: `src/data/contributions.ts`, `src/data/bugs.ts` (157 merged external PRs and 45 open, counted 2026-12-29).
- Claims with sources: `src/data/claims.ts`.
- Projects and case studies: `src/data/resume.tsx`, `src/app/projects/*`.
- Photo: `public/profile.jpg`, cropped for the site as `public/shots/shaswat-800.webp`.
- Product screenshots: `public/shots/`, indexed in `src/data/shots.ts`.
- Absent, must not be fabricated: CGPA, CampusLoop user counts, Bitotsav load figures, testimonials, employer names.

## Product Principles

1. Every number links to its source, or it does not appear.
2. Show the work: real screenshots and real pull requests before biography.
3. One audience: a reviewer deciding whether to interview.
4. Fast and readable on a mid-range laptop and a phone; content works without JavaScript.
5. Say what is not true or not finished (drafts, self-reported numbers) instead of rounding up.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard access to every control including the Cmd+K palette, visible focus, reduced-motion support.
