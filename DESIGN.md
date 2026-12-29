# Design system: road signs

The site is set like a highway: yellow and green signs, asphalt, lane markings, and Overpass, the open typeface drawn from US highway lettering. A sign has one job, which is to be read at speed by someone who is only passing, and that is how a recruiter reads a portfolio. The world comes from the subject: the hero photo is Shaswat on a motorbike on a campus road at night, and his largest body of upstream work is in public transit software.

It replaces the mail-archive system ("the patch series"), which was monospace, colourless and had no pictures.

Product truth lives in `PRODUCT.md`. This file records visual decisions only.

## Principles

1. **Readable at speed.** Big, heavy, short headings. One idea per sign.
2. **Show the product.** Every product with an interface is shown by a real screenshot, never an icon or an illustration.
3. **Colour is a place.** Yellow is the entrance and the exit (page head, footer). Green is a distance board or a "go" state. Asphalt is the road between sections.
4. **Numbers sit on a board and link to a source.** A merged count reads like a distance, and the claim is checked on `/proof`.
5. **Works without JavaScript.** The theme toggle, the Ctrl+K palette, post search, `/ride` and `/status` need it. Everything else is in the HTML, and every drawing is complete before a script runs.
6. **Movement explains.** An animation shows how something works (a fix, a product, a career), or it gives the hero its life. It never hides content while it waits to play.

## Colour

HSL tokens in `src/app/globals.css`, mapped through `tailwind.config.ts`. `.sign-yellow`, `.sign-green` and `.asphalt` re-point the ground, text, border and link tokens, so any component placed on them stays legible without its own variants.

| Token | Value | Use |
|---|---|---|
| `--yellow` | `46 100% 54%` | page head, footer, primary action on dark grounds |
| `--green` | `156 100% 18%` | distance board, merged and live states |
| `--ink` | near black | text on yellow, solid buttons |
| `--asphalt` | dark blue-grey | full-width dark bands |
| `--link` | blue, lighter in dark mode | links on plain grounds |

Yellow and green keep their values in dark mode, as real signs do; only the plain ground changes. Text is ink on yellow and white on green, never the reverse.

## Type

- **Overpass** (`next/font/google`, variable) for everything. Headings 800 with -0.02em tracking, prose 400, links and labels 600 to 700.
- **Overpass Mono** for code and for the date column in lists.
- Headings use `text-wrap: balance`; `h3` and prose use `pretty`.
- Overpass sits high in its box. Buttons and state plates add a little top padding to centre it by eye; keep that when adding a new one.

## Components (`src/components/sign.tsx`)

| Component | What it is |
|---|---|
| `PageHead` | full-width yellow sign: optional back link, title, intro, a page sign or product logo, and a column of `Facts` |
| `Facts` | label and value pairs under heavy rules |
| `State` | small plate: green for merged or live, yellow for in review, plain for reported |
| `Shot` | responsive screenshot with fixed dimensions from `src/data/shots.ts` |
| `SectionHeading`, `Meta`, `Ext`, `Page` | section title, source line, external link, page width |

The rest of `src/components/`:

| File | What it is |
|---|---|
| `road/hero-road.tsx` | the night road behind the hero: a three.js scene from `src/lib/road3d.ts`, loaded when the page is idle over a still picture of its first frame. The bike, rider and props are Sculta models (`models/`). Boards link to products, the pointer steers, and there is a pause button |
| `road/night-drive.tsx`, `road/drive-scene.tsx` | `/projects`: the eight products as stops on the same road. Each stop is a normal list item with its sign and screenshot; when the scene is ready the screenshots move onto giant roadside screens and the page's own scroll rides between them. Nothing takes over the scroll. Logos jump to a stop, a click on a screen opens the case study |
| `merge-city.tsx` | the open-source city (`src/lib/city3d.ts`), on the home page and at the top of `/open-source`: a building per project, a lit window per merged pull request, switched on in merge order. Drag or use the arrows to walk the street, point at a window to read it, click to open it |
| `logos.tsx` | the personal mark (an S-bend road in a diamond) and nine product logos, redrawn as SVG so their parts can move |
| `pictogram.tsx` | diamond page signs, one per inner page: merge, beetle, winding road, and so on. 404 is a dead end |
| `product-stage.tsx` | pick a logo, see that product's screen. Radio inputs and CSS, no script |
| `merge-board.tsx`, `flap.tsx` | the counts behind the city on a green board with split-flap digits, by project or by month |
| `fix-diagram.tsx` | before and after of a bug fix as a small looped drawing |
| `career-road.tsx` | the road from web team to tech lead; the bike follows the scroll |
| `post-index.tsx`, `date-plate.tsx` | the writing index with search and topics, and its green date plates |
| `timeline-list.tsx` | merges, posts and launches by day |
| `motion.tsx` | sets `data-on` and `data-seen` on `[data-motion]` elements; moves the bike in the header |

CSS classes in `globals.css`: `.shell`, `.btn`, `.btn-solid`, `.road-line` (dashed lane marking), `.row-link`, `.letter` (long-form prose).

## Layout

- `.shell` is the one page width. Coloured grounds run edge to edge; their content stays on the shell.
- Home order: the road with name and photo, the product stage, the open-source city, six fixes, the career road, writing and roles, contact.
- The header has two rows below 1024px; `scroll-padding-top` in `globals.css` matches it.
- Lists are rows between hairlines, not cards.

## Motion

One 3D moment per page, each made of real work: the road in the hero and on `/ride`, the night drive on `/projects` (both `src/lib/road3d.ts`), and the city (`src/lib/city3d.ts`). They share `src/lib/scene-kit.ts`, load only when they are about to be seen, draw only while something moves, and leave a finished picture or plain list when WebGL is off. In the city every lit window must be a merged pull request; the skyline behind it has no lights for that reason. Everything else lives in `src/app/motion.css`, in plain CSS and SVG, with no animation library.

- **At rest, finished.** Each drawing's still state is the complete drawing. Motion plays on top of it.
- **On screen only.** Loops run inside `[data-on]`, which `motion.tsx` sets while the element is visible. The hero road stops when it scrolls away, when the tab is hidden, or when someone presses Pause.
- **One idea each.** A logo moves the part that means something: SketchFlow draws its strokes, IndexFast leaves a streak, ScriptlyStore's caret blinks.
- **Easing** is `--ease-out-expo`. No bounce.
- **`prefers-reduced-motion`** stops every loop, the header bike and the hero road, shows fix diagrams in their fixed state, keeps `/projects` a plain list, and shows the city with all its lights on.

## Share cards and icons

`public/og.png` is the hero at 1200x630. Case studies draw their own card in `src/app/projects/og.tsx` with `src/fonts/overpass-800.ttf`. The icon is the S-bend road in a yellow diamond, the same path as `Mark` in `logos.tsx`.

## Résumé

`/resume` and `/resume/<role>` render `src/components/resume-document.tsx` on a white sheet with no road styling. The PDFs in `public/` are typeset from the same text with LaTeX (`resume/resume.cls`, `npm run resume:pdf`): one A4 page, one column, Source Sans 3, black text with links in sign green, capital section titles with standard names, and who/what/where/when on two lines, so applicant tracking systems can read every field.

## Don't

- Don't put yellow text on white, or white text on yellow.
- Don't use the green board for anything but counts with a public source.
- Don't add stock images, generated pictures or decorative icons. Page signs and product logos are the only pictograms, and each page has one.
- Don't backdate a post. `publishedAt` is the day it first went up, here or on Dev.to; `mergedAt` is the day the fix landed.
- Don't add a number without a link to its source (`src/data/claims.ts`).
