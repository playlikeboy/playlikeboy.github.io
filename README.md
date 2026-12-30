# Shaswat Raj: portfolio

Source for **[playlikeboy.github.io](https://playlikeboy.github.io)**.

Software engineer and founder, B.Tech CSE student at BIT Mesra (2028), Tech Lead for Bitotsav '26 and Joint Secretary of ACM BIT Mesra. Open to SDE, AI, full-stack, founding, forward-deployed and DevOps/platform internships and new-grad roles.

- [Résumé](https://playlikeboy.github.io/resume) · [PDF](https://playlikeboy.github.io/resume.pdf)
- Evidence by role (each with a tailored résumé PDF): [SDE](https://playlikeboy.github.io/roles/sde) · [AI Engineer](https://playlikeboy.github.io/roles/ai) · [Full-Stack / Product](https://playlikeboy.github.io/roles/fullstack) · [Founding Engineer](https://playlikeboy.github.io/roles/founding) · [Forward Deployed](https://playlikeboy.github.io/roles/fde) · [DevOps / Platform](https://playlikeboy.github.io/roles/devops)
- [Projects](https://playlikeboy.github.io/projects) · [Open source](https://playlikeboy.github.io/open-source) · [Writing](https://playlikeboy.github.io/blog) · [Timeline](https://playlikeboy.github.io/timeline) · [Story](https://playlikeboy.github.io/story) · [Exploring](https://playlikeboy.github.io/exploring) · [Ride the road](https://playlikeboy.github.io/ride)

## Highlights

- 153 pull requests merged in other people's projects in the last 12 months (counted 29 December 2026), 67 of them in [OneBusAway](https://github.com/OneBusAway) and 10 in [ORAS](https://github.com/oras-project). [Full list](https://playlikeboy.github.io/open-source).
- Also merged in [google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c), [T3 Code](https://github.com/pingdotgg/t3code/pull/23775), [MoFA](https://github.com/mofa-org/mofa/pull/1577), [Preact](https://github.com/preactjs/preact/pull/5331) ([twice](https://github.com/preactjs/preact/pull/5387)) and [Editor.js](https://github.com/codex-team/editor.js/pull/3040). In review at Kmesh, Svelte and Lexical.
- Don't take my word for it: [the proof page](https://playlikeboy.github.io/proof) asks GitHub and npm from your own browser.
- Tech lead for Bitotsav '26 — the platform behind a ~5,000-participant festival.
- [SopKit](https://sopkit.space): 1,014 free browser tools. It served 4.3 million requests in one 30-day window.
- Founder and only engineer of [IndexFast](https://playlikeboy.github.io/projects/indexfast), [RUXs](https://playlikeboy.github.io/projects/ruxs), [ScriptlyStore](https://playlikeboy.github.io/projects/scriptly), [CampusLoop](https://playlikeboy.github.io/projects/campusloop) and [Daksha](https://playlikeboy.github.io/projects/daksha).
- [Exploring](https://playlikeboy.github.io/exploring) Blood and Rust, with a [small lab](lab/zero-is-a-time) that gives both a bug I fixed in Go.

## How this site is built

| Part | Choice |
|------|--------|
| Framework | Next.js (App Router, static export), React, TypeScript |
| Styling | Tailwind CSS with the night-highway system in `DESIGN.md`, set in Overpass and Pavement, a stretched cut of it made by `scripts/pavement-font.py` |
| Motion | The opening shot, `/ride`, the night drive on `/projects` and the open-source city are three.js scenes with models written in [Sculta](https://github.com/wrong-nebula/sculta). Everything else is hand-written SVG and CSS. Scenes start over a still picture, stop off screen and respect reduced motion |
| Content | `src/data/*.ts(x)` and MDX in `content/` |
| Deploy | GitHub Actions → GitHub Pages on every push to `main` |
| Mirror | A second workflow pushes `main` to GitLab |

Where to edit:

- `src/data/ventures.ts`, `stage.ts`: the products (words and links; colours and order) and the six fixes on the home page
- `src/data/shots.ts`: product screenshots (files in `public/shots/`)
- `src/data/claims.ts`: every number on the site, its source, and the question `/proof` asks to check it
- `src/data/bugs.ts`: the bug journal
- `src/data/contributions.ts`: upstream pull requests. Run `npm run city:poster` after refreshing it
- `src/data/roles.ts`: the six role pages
- `src/data/launches.ts`: launch dates on the timeline
- `src/data/exploring.ts`: the projects on `/exploring`. `node scripts/exploring.mjs` refreshes their star counts
- `lab/zero-is-a-time/`: one bug in Go, Rust and Blood. `sh run.sh` runs all three and saves what the compilers say, which `/exploring` shows
- `src/data/resume-variants.ts`: the text of the seven résumés. The `/resume` pages and the PDFs are both made from it
- `src/data/resume.tsx`: name, address and site-wide details
- `src/app/projects/*/page.tsx`: case studies, built with `case-study.tsx`; `og.tsx` draws their share cards
- `src/components/logos.tsx`, `pictogram.tsx`, `fix-diagram.tsx`: animated logos, page signs and fix diagrams
- `src/lib/hero3d.ts`, `road3d.ts`, `city3d.ts`: the opening shot, the road for `/ride` and `/projects`, and the city. `finish.ts` and `scene-kit.ts` are shared by all three
- `models/*.sculta`: the motorcycle, rider and roadside props as text; `node scripts/models.mjs` turns them into `public/models/*.glb`
- `scripts/hero-poster.mjs`, `city-poster.mjs`: the still pictures shown before a scene loads (both need a running server); `boards.mjs` redraws the roadside boards
- `resume/`: the LaTeX. `resume.cls` is the design, and the `.tex` files are written by `scripts/resume-pdf.mjs`

## Writing a post

Add `content/<slug>.mdx`. The front matter fields are:

| Field | Meaning |
|------|--------|
| `title`, `summary`, `topics` | shown in the index and used by search |
| `publishedAt` | the day the post first went up, here or on Dev.to. Never backdated |
| `source` | Dev.to address, if it appeared there first. The page then names Dev.to as canonical |
| `pr`, `mergedAt` | the pull request the post is about, and its merge day |
| `diagram` | a drawing from `fix-diagram.tsx` |
| `image` | a picture in `public/blog/` |

## Local development

```bash
bun install
bun run dev
```

Rebuild the résumé PDFs after editing `src/data/resume-variants.ts`. This needs LuaLaTeX; [TinyTeX](https://yihui.org/tinytex/) is enough, with `tlmgr install sourcesans latex-lab tagpdf pdfmanagement luamml colorprofiles`. The script stops with an error if a résumé is not exactly one page or if its text can't be read back in order:

```bash
npm run resume:pdf
```

For a copy with a phone number or CGPA, set `RESUME_PHONE` and `RESUME_CGPA` on that command. Those copies go to `private-resumes/`, which git ignores.

## Contact

[sh20raj@gmail.com](mailto:sh20raj@gmail.com) · [GitHub](https://github.com/playlikeboy) · [LinkedIn](https://linkedin.com/in/sh20raj)

## License

MIT
