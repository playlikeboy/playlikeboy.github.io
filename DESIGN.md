# Design system: the highway at night

The site is a road at night. You arrive on a wet road where the name stands in lit letters, products come past like roadside screens, and every sign is something your headlight picks out. The world comes from the subject: the one photo is Shaswat on a motorbike on a campus road at night, and the largest body of upstream work is in public transit software.

It replaces the daytime road-sign system, which used the same signs on a plain white page and looked basic. Night, depth and size are what changed.

Product truth lives in `PRODUCT.md`. This file records visual decisions only.

## Principles

1. **One thing per screen, very large.** A product, a number or a sentence gets the whole view. If a section would look like a grid of cards, it is wrong.
2. **Show the product.** Every product with an interface is shown by a real screenshot, on a ground in its own colours. Work without an interface is shown by a drawing of how it works.
3. **Light is the material.** The ground is dark, so colour comes from things that are lit: signs, screens, lamps, windows. The pointer is a headlight.
4. **Numbers can be checked.** Every number has a row in `src/data/claims.ts`, and `/proof` lets a visitor ask GitHub or npm from their own browser.
5. **Works without JavaScript.** Pages are complete HTML. 3D scenes start over a still picture of themselves. Only the theme switch, Ctrl+K, search, `/ride`, `/status` and the live checks on `/proof` need a script.
6. **Movement explains.** An animation shows how something works, or carries you to the next thing. It never hides content while it waits to play.

## Colour

HSL tokens in `src/app/globals.css`, mapped through `tailwind.config.ts`. Night is the default (`localStorage.lights`); the header has a switch to day. `.night` forces the night tokens on a section whichever is chosen, for scenes and anything beside them. `.sign-yellow`, `.sign-green` and `.asphalt` re-point the ground, text, border and link tokens, so anything placed on them stays legible.

| Token | Value | Use |
|---|---|---|
| `--yellow` | `46 100% 54%` | the name, page signs, main action, footer |
| `--green` | `156 100% 18%` | gantries and count boards, merged and live states |
| `--background` | `212 34% 5%` at night, white by day | the plain ground |
| `--link` | sign yellow at night, blue by day | links and labels |
| `--tail` | tail-light red | the smallest accents only |

Product colours (`bg`, `glow`, `ink`) are in `src/data/stage.ts` and are used the same way everywhere: home panels, the night drive, case studies and share cards. Text is ink on yellow and white on green, never the reverse.

## Type

- **Pavement** (`src/fonts/pavement.woff2`) for display: Overpass Black stretched 1.55 times as tall, as lettering is when it is painted on a road. `.pave` sets it in capitals; `.pave-mixed` keeps lower case, and is always used for "RUXs". Sizes are `--pave-1`, `--pave-2` and `--pave-3`. It is only for a few words at a time. `scripts/pavement-font.py` makes it.
- **Overpass** for everything else. Headings 800, prose 400, links and labels 600 to 700.
- **Overpass Mono** for code.
- Both sit high in their box. Buttons, plates and display lines add a little space on top to centre them by eye.

## Light

- `Headlight` in `motion.tsx` writes the pointer's place to `--hx` and `--hy`. `.sheet` (yellow) and `.sheet-green` are reflective sign sheeting that brightens around that point.
- `src/lib/finish.ts` is the shared finish of the 3D scenes: bloom, tone, a wet road with reflections, and light trails.
- A lamp or a lit window always means something. On `/proof` and `/status` green is confirmed or up. In the city a lit window is a merged pull request, and the skyline behind it stays dark for that reason.

## Pages

| Page | Its one idea |
|---|---|
| `/` | The name as 3D letters beside a wet road, a rider passing. Then the photo with one sentence, a screen per product, the city, a bench of fixes, the years |
| `/projects` | The night drive: scroll to ride past eight giant screens |
| `/projects/*` | A plate in the product's colours with its name edge to edge and its real screen, then plain sections, then the next product |
| `/open-source` | The city: a building per project, a lit window per merged pull request, then the whole list |
| `/bugs` | A road with one hole per bug: ticked, coned off or open |
| `/proof` | A traffic light per claim, and a button that checks it |
| `/story` | Chapters with giant dates |
| `/exploring` | One line of code meets a barrier in each new language, then a road with an exit per project |
| `/roles/*` | Evidence for one job, each piece with a picture, a drawing or a link |
| `/ride` | A small game on the same road |
| `/timeline`, `/blog`, `/status` | A page sign over a road, then a quiet list |

One 3D moment per page at most. Reading pages have none.

## Components

| File | What it is |
|---|---|
| `sign.tsx` | `PageHead` (road, title, diamond sign), `Facts`, `State`, `Shot`, `SectionHeading`, `Ext`, `Page` |
| `home/hero.tsx` | the opening shot (`src/lib/hero3d.ts`): the heading's letters are replaced in place by 3D ones. Click for a wheelie, Pause to stop |
| `home/product-stack.tsx` | one sticky panel per product; the screenshot tips upright as it arrives |
| `home/workshop.tsx` | six fixes and a bench that shows the chosen one breaking, then working. Radio buttons and CSS |
| `home/lit.tsx` | a sentence whose words light up as it comes up the screen |
| `road/night-drive.tsx`, `road/drive-scene.tsx` | the drive on `/projects` (`src/lib/road3d.ts`) |
| `merge-city.tsx` | the city (`src/lib/city3d.ts`). Drag or use the arrows to walk the street, point at a window to read it |
| `merge-board.tsx`, `flap.tsx` | the same counts on a green board with split-flap digits |
| `proof-list.tsx` | claims with traffic lights and live checks; `Lamps` is also used on `/status` |
| `fix-diagram.tsx` | before and after of a fix as a small looped drawing |
| `logos.tsx`, `pictogram.tsx` | product logos whose parts move, and one diamond sign per inner page |
| `post-index.tsx`, `timeline-list.tsx`, `date-plate.tsx` | the writing index and the timeline |
| `motion.tsx` | the headlight, and `data-on` / `data-seen` on `[data-motion]` elements |

## Layout

- `.shell` is the one page width. Coloured grounds run edge to edge or are inset plates; their content stays on the shell.
- Display type is sized from its container, so a name always fits the plate it is on.
- Lists are rows between hairlines, never cards.

## Motion

- **At rest, finished.** Each drawing's still state is the complete drawing. `public/models/hero-*.webp` and `public/city/*.webp` are stills taken from the scenes (`npm run hero:poster`, `npm run city:poster`, with a server running).
- **On screen only.** Loops run inside `[data-on]`. Scenes load when they are about to be seen, and draw only while they can be seen.
- **Never take over the scroll.** Sticky panels and the drive follow the page's own scroll.
- **Easing** is `--ease-out-expo`. No bounce.
- **`prefers-reduced-motion`** gives one still frame in the hero, plain panels, fixed-state diagrams, `/projects` as a list, and the city with all its lights on.

## Share cards and icons

`public/og.png` is a frame of the hero at 1200x630. Case studies draw their own card in `src/app/projects/og.tsx`: the product's colours, its name in Pavement and its screenshot. The icon is the S-bend road in a yellow diamond, the same path as `Mark` in `logos.tsx`.

## Résumé

`/resume` and `/resume/<role>` render `src/components/resume-document.tsx` on a white sheet with no road styling. The PDFs in `public/` are typeset from the same text with LaTeX (`resume/resume.cls`, `npm run resume:pdf`): one A4 page, one column, Source Sans 3, black text with links in sign green, capital section titles with standard names, and who/what/where/when on two lines, so applicant tracking systems can read every field.

## Don't

- Don't put yellow text on white, or white text on yellow.
- Don't add stock images, generated pictures or decorative icons. Page signs and product logos are the only pictograms.
- Don't light a window, a lamp or a sign that doesn't stand for something real.
- Don't set more than a sentence in Pavement.
- Don't backdate a post. `publishedAt` is the day it first went up, here or on Dev.to; `mergedAt` is the day the fix landed.
- Don't add a number without a row in `src/data/claims.ts`. The star counts on `/exploring` are the exception: they are other people's, and the page gives their date and links to each one.
