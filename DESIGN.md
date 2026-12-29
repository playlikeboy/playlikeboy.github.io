# Design system: road signs

The site is set like a highway: yellow and green signs, asphalt, lane markings, and Overpass, the open typeface drawn from US highway lettering. A sign has one job, which is to be read at speed by someone who is only passing, and that is how a recruiter reads a portfolio. The world comes from the subject: the hero photo is Shaswat on a motorbike on a campus road at night, and his largest body of upstream work is in public transit software.

It replaces the mail-archive system ("the patch series"), which was monospace, colourless and had no pictures.

Product truth lives in `PRODUCT.md`. This file records visual decisions only.

## Principles

1. **Readable at speed.** Big, heavy, short headings. One idea per sign.
2. **Show the product.** Every product with an interface is shown by a real screenshot, never an icon or an illustration.
3. **Colour is a place.** Yellow is the entrance and the exit (page head, footer). Green is a distance board or a "go" state. Asphalt is the road between sections.
4. **Numbers sit on a board and link to a source.** A merged count reads like a distance, and the claim is checked on `/proof`.
5. **Works without JavaScript.** Only the theme toggle, the Ctrl+K palette, the board highlight and `/status` need it.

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
| `PageHead` | full-width yellow sign: optional back link, title, intro, and a column of `Facts` |
| `Facts` | label and value pairs under heavy rules |
| `State` | small plate: green for merged or live, yellow for in review, plain for reported |
| `Shot` | responsive screenshot with fixed dimensions from `src/data/shots.ts` |
| `SectionHeading`, `Meta`, `Ext`, `Page` | section title, source line, external link, page width |

`src/components/distance-board.tsx` is the green board on the home page. CSS classes in `globals.css`: `.shell`, `.btn`, `.btn-solid`, `.board`, `.road-line` (dashed lane marking), `.row-link`, `.letter` (long-form prose).

## Layout

- `.shell` is the one page width. Coloured grounds run edge to edge; their content stays on the shell.
- Home order: name and photo, products with screenshots, the game, the distance board, six fixes, the road from web team to tech lead, writing and roles, contact.
- Lists are rows between hairlines, not cards.

## Motion

The distance board brightens under the pointer, the way a sign does under headlights. Links and buttons have short colour transitions. `prefers-reduced-motion` turns transitions off.

## Share cards and icons

`public/og.png` is the hero at 1200x630. Case studies draw their own card in `src/app/projects/og.tsx` with `src/fonts/overpass-800.ttf`. The icon is an ink "S" on yellow.

## Résumé

`/resume` and `/resume/<role>` render `src/components/resume-document.tsx` on a white sheet in the system sans, with no road styling, because it prints to a one-page A4 PDF that applicant tracking systems can read (`bun run resume:pdf`).

## Don't

- Don't put yellow text on white, or white text on yellow.
- Don't use the green board for anything but counts with a public source.
- Don't add stock images, generated pictures or decorative icons.
- Don't add a number without a link to its source (`src/data/claims.ts`).
