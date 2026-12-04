# Layers — Style Reference (Option D, "One Ink")

> **DRAFT. Pending Juanma's approval. Not canonical.** The canonical direction is still [`design.md`](./design.md). This file describes Option D only and replaces nothing until it is approved.
>
> File name: the brief asked for `docs/DESIGN.md`. This disk is case-insensitive, so that name is the same file as the existing `docs/design.md`, which must not be touched. Hence `DESIGN-option-d.md`.

> One ink on paper. Cobalt carries the type, the rules, the panels and the pictures; cool off-white paper carries everything else. Pictures are our own drawings of paperwork, printed as dots. There are no mock-ups.

**Theme:** light

Layers is a small senior team that redesigns one manual workflow with the people who run it and builds the tested system that runs it. The site should look like the working documents of that team: a drawing set, not a brochure. One cobalt ink is used for display type, rules, buttons, full-bleed panels and imagery. Paper is a cool off-white (the "mist" tone Juanma chose on 4 December 2026). There is no second hue, no gradient, no shadow and no rounded corner. Imagery is a small set of 1-bit dithered prints that we generate ourselves from scenes of case papers, so the page shows real work without drawing a literal flowchart. There are no mock-ups of software screens or documents; where there is no print, type and rules carry the section.

Values below use the token names in `design-system/handover/tokens.css`. Hex is the source; the OKLCH twins live in the same file.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Cobalt | `#1B2EB0` | `--ink`, `--signal-strong`, `--line-strong`, `--line-input`, `--human` | The one ink. Headings, labels, rules, input outlines, primary buttons, full-bleed panels, the dots in prints, links, focus ring |
| Deep Cobalt | `#14228A` | `--ink-soft`, `--human-strong` | Lead paragraphs, button hover |
| Slate | `#363E6B` | `--text-muted` | Body paragraphs. A grey taken from the same blue, so long text is calm to read |
| Faint Slate | `#555C85` | `--text-faint` | Helper text and captions only |
| Paper | `#EEF0F3` | `--surface` | Page ground. Cool off-white ("mist"), not cream and not white |
| Light Paper | `#F7F8FA` | `--canvas` | Alternate section band |
| Sheet White | `#FFFFFF` | `--surface-raised`, `--on-ink` | Form and calculator panels; text and buttons on cobalt |
| Paper Shade | `#E0E3E8` | `--surface-muted` | Notices and disabled fills |
| Hairline | `#B9BEE0` | `--line` | Row separators inside a section |
| Cobalt Wash | `#DADFF6` | `--signal-soft`, `--human-soft` | Text selection and light fills |
| Tint | `#D6DCFA` | `--signal-on-ink` | Small accents on cobalt |
| Soft White | `#C9CFF5` | `--on-ink-muted` | Secondary text on cobalt |
| Panel Rule | `#5F6DCB` | `--ink-line` | Hairlines on cobalt |
| Raised Cobalt | `#2439C2` | `--ink-surface` | Raised surface on cobalt (rare) |
| Mid Cobalt | `#4458E0` | `--signal` | Charts only |
| Error | `#A12623` | `--error` | Form validation only. The single exception to one ink, and only when something is wrong |

Checked contrast: Cobalt on Paper 8.9:1, on Light Paper 9.6:1, on Sheet White 10.2:1. Slate on Paper 8.9:1. Faint Slate on Paper 5.7:1, on Paper Shade 5.0:1. Sheet White on Cobalt 10.2:1. Soft White on Cobalt 6.7:1.

## Tokens — Typography

### Instrument Sans Variable — the only family · `--font-sans`, `--font-display`
- **Licence:** SIL Open Font Licence, self-hosted through Fontsource
- **Weights:** 400 body, 460 section headings, 500 display, titles, labels and buttons, 600 inline emphasis
- **Role:** everything. Display is set large and tight; text is set plain.

Not used on the homepage: Newsreader (serif) and IBM Plex Mono. No italics. No uppercase labels. No letter-spaced caps.

### Type Scale

| Role | Weight | Size | Line Height | Letter Spacing | Class |
|------|--------|------|-------------|----------------|-------|
| display (H1) | 500 | `clamp(2.75rem, 6.6vw, 6rem)` | 0.98 | -0.04em | `.type-display` |
| chapter (H2) | 460 | `clamp(2rem, 4.2vw, 3.75rem)` | 1.04 | -0.032em | `.type-chapter` |
| figure | 500 | set by context | 0.95 | -0.045em, tabular numerals | `.type-figure` |
| title (H3) | 500 | 1.1875rem | 1.35 | -0.015em | `.type-title` |
| lead | 400 | 1.125rem | 1.6 | 0 | `text-lg` |
| body | 400 | 1rem or 0.9375rem | 1.6 | 0 | — |
| side label | 500 | 0.875rem | 1.4 | 0 | `.side-label` |
| small label | 500 | 0.8125rem | 1.4 | 0 | `.operational-label` |
| button | 500 | 0.875rem | 1 | 0 | — |

Smallest text is 0.75rem and only for legal microcopy.

## Tokens — Spacing & Shapes

**Base unit:** 4px. **Density:** open. Sections breathe; rows are tight.

### Spacing Scale
`--space-1` 4px, `-2` 8px, `-3` 12px, `-4` 16px, `-5` 20px, `-6` 24px, `-8` 32px, `-10` 40px, `-12` 48px, `-16` 64px, `-20` 80px, `-24` 96px, `-32` 128px.

### Border Radius

| Element | Value |
|---------|-------|
| buttons, inputs, panels, prints | 0 |
| radio dots | 999px |

Tokens `--radius-xs`, `--radius-control`, `--radius-cta`, `--radius-module` and `--radius-artifact` are all `0`.

### Shadows

None. `--shadow-lifted` is `none`; `--shadow-sheet` is kept only as a 1px cobalt outline (`0 0 0 1px #1B2EB0`) and is not used on the homepage.

### Layout

- **Content width:** 77.5rem (`--content`), gutters 20px, 32px, 48px
- **Grid:** 12 columns, 24px gap. Side label in columns 1–3, content in 4–12
- **Section:** hangs from a 1px cobalt rule; 24–32px above the heading, 80–128px below the content
- **Control height:** 48px for call-to-action buttons, 44px minimum for anything tappable

## Components

### Header bar
**Role:** site navigation
A 68px Paper bar. Cobalt wordmark at left, Slate 14px links, one outlined cobalt button at right (44px tall, square). A cobalt hairline appears under it on scroll.

### Cobalt hero
**Role:** opening statement
Full-bleed Cobalt. Display H1 in Sheet White, at most 11ch wide, set low and left. Lead paragraph at most 44ch: first sentence Sheet White 600, the rest Soft White. One Sheet White button with cobalt text, one white underlined text link. The casework print sits bottom-right and bleeds off the right and bottom edges; it dissolves to solid cobalt before it reaches the paragraph. Body text never sits on dots.

### Dither print
**Role:** the only imagery
A 1-bit PNG of white dots, shown at 86% opacity on Cobalt. Each dot cell is exactly 2 CSS pixels. Rendered with `image-rendering: pixelated` at exactly twice its pixel size; never stretched, never fluid. A container crops it instead. Decorative: empty `alt`, `aria-hidden`. See Imagery for what a print may show.

### Outcomes row
**Role:** the four results under the hero
Four columns hanging from the hero's bottom edge, divided by 1px cobalt vertical rules. Title in Cobalt, one line of Slate text. On small screens it becomes a ruled list.

### Section head
**Role:** start of every section
A 1px cobalt rule across the content width. Side label (Cobalt, sentence case) at left, chapter heading at right, optional lead in Deep Cobalt.

### Ruled list
**Role:** rows of title plus explanation
Rows separated by Hairline; the first row hangs from a cobalt rule. Title in Cobalt 500, text in Slate. No cards, no icons, no bullets.

### Primary button
**Role:** main action on paper
Square, Cobalt fill, Sheet White 14px/500 sentence-case label, 48px tall, 20px side padding. Hover is Deep Cobalt. No arrow, no brackets, no icon.

### Inverse button
**Role:** main action on cobalt
Square, Sheet White fill, Cobalt label. Focus ring is a 2px cobalt gap then a 2px white ring.

### Text link
**Role:** secondary action
Cobalt 500 with a 1px underline at 40% that goes solid on hover; 44px tall hit area. On cobalt it is white.

### Decision table
**Role:** steps that each end in a decision (How we work)
A ruled list in columns 4–12. Each row: Cobalt number, title and Slate description at left; at right, behind a vertical Hairline, the decision question in Cobalt 22px/500 with -0.02em tracking. On small screens the question sits under the description at 18px. No header row, no icons, no sample data.

### Statement
**Role:** the one sentence a section must land
A single sentence at `clamp(1.375rem, 2.3vw, 2rem)`, weight 500, line height 1.2, -0.02em tracking, hanging from a 1px rule. On cobalt it is Sheet White under a white rule. At most one per section.

### Cobalt panel
**Role:** the workflow pilot offer
Full-bleed Cobalt band. Sheet White heading and Soft White text at left; the pilot sentence as a Statement at right, aligned to the bottom; inverse button; three ruled columns; platform names as text, without logos. No picture.

### Form and calculator
**Role:** contact and estimate
Sheet White panels hanging from a cobalt rule. Inputs are square with a 1px cobalt outline, 44px tall. The result figure is Cobalt, weight 500. Error text is the only red on the site.

### Footer
**Role:** close
Full-bleed Cobalt, white wordmark, Soft White links with 44px hit areas.

## Do's and Don'ts

### Do
- Use Cobalt `#1B2EB0` as the only ink: type, rules, buttons, panels and prints.
- Keep the ground Paper `#EEF0F3`; alternate with Light Paper `#F7F8FA`; put forms and the calculator on Sheet White.
- Set H1 and H2 large, tight and in sentence case. Let them run three or four lines.
- Hang every section from a 1px cobalt rule. Use vertical rules only to divide true columns.
- Show work through prints of paperwork. Where there is no print, let type and rules carry the section.
- Keep corners square and surfaces flat.
- Keep every tappable thing at least 44px tall and wide.
- Write labels as plain words in sentence case.

### Don't (anti-slop rules)
- No second accent colour. No amber, no green ticks, no gradient, no glow, no glass.
- No monospace type, no uppercase labels, no letter-spaced caps, no numbered eyebrows such as `01 / STRATEGY`.
- No bracket buttons such as `[ LEARN MORE → ]`, no arrows on buttons, no section codes such as `[OCI.2]`.
- No scramble, glitch, typewriter or counting-number text effects.
- No tilted cards, no floating cards, no drop shadows, no rounded cards.
- No italic taglines, no figure captions such as "FIG. 1" or "PLATE 2".
- No literal flowchart, swimlane or node-and-arrow diagram as illustration.
- No mock-ups of software screens, chat or assistant windows, dashboards or sample documents, however tidy.
- No dotted globes, particles, starfields, isometric layer stacks, or any abstract "AI" picture.
- No ASCII character art. Prints are dots, never letters or symbols.
- No stock photos, no photos of people or offices, no AI-generated images.
- No client names, logos, numbers or results in any picture.
- No body text on top of a print.
- Never scale a print by a non-whole factor.

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Paper | `#EEF0F3` | Page ground, header |
| 0 | Light Paper | `#F7F8FA` | Alternate section band |
| 1 | Sheet White | `#FFFFFF` | Form and calculator panels |
| 2 | Cobalt | `#1B2EB0` | Hero, pilot panel, footer, print tiles, primary buttons |

## Elevation

There is none. Separation comes from the change of ground (Paper, Sheet White, Cobalt) and from 1px rules. A form or calculator panel is a white sheet under a cobalt rule.

## Imagery

Imagery is one family: **one-ink prints**.

- **Subject:** the paperwork of a workflow. Loose case papers, a registered run of the same form, a squared stack with index tabs. The subject is always our own scene of documents, never a diagram and never an abstract shape.
- **How they are made:** `design-system/prints/make_prints.py` draws each scene in code (sheets in perspective, greeked lines, soft shadows, a light field) and converts it with an 8×8 ordered (Bayer) dither to a 1-bit PNG. Ordered dithering is a published technique; the scenes and the code are ours. There is no source photograph and no third-party asset.
- **Current prints:** `casework` (hero: loose papers at the far end come into one even run and end in one clear sheet), `casework-narrow` (small screens), `handover` (a squared stack with tabs: the pack the team takes over).
- **Rules:** white dots on Cobalt only. Dot cell 2 CSS pixels. A print bleeds off an edge or fills a square cobalt tile; it never floats in a frame with a caption. Marks on a sheet are bars and squares, never readable words. At most three prints on a page.
- **New prints:** add a scene function to the script. Do not dither photographs, screenshots or anything we did not draw.

There is no second kind of picture: no interface mock-ups and no sample documents.

## Layout

A text-led page on a 12-column grid. The hero is the only place where type and picture overlap. After it, every section repeats one pattern: cobalt rule, side label at left, large heading and content at right. Rhythm comes from three full-bleed cobalt bands (hero, pilot panel, footer) separated by paper sections. Columns of equal items are divided by vertical rules; rows by hairlines. Empty space is left empty.

## Motion

- One moment only: the hero print "develops" from top to bottom in stepped passes (`clip-path`, 900ms, `steps(14)`, 150ms delay), like a plotter pass.
- State changes (hover, focus, accordion) use 220ms ease-out.
- Nothing loops. Nothing moves on scroll. No text animation of any kind.
- With `prefers-reduced-motion: reduce` the print is simply there.

## Accessibility

- WCAG AA at minimum; the pairs listed under Colors are the only text pairs allowed.
- Focus ring: 2px Cobalt outline with 3px offset on paper; 2px white on cobalt.
- Tap targets at least 44×44px.
- Prints are decorative and hidden from assistive technology.
- No horizontal scroll at 390px or 1440px. Images have fixed sizes, so nothing shifts on load.

## What we took from the reference, and what we left

Reference studied: the Outsource Consultants site (oci.madebybuzzworthy.com).

- **Taken, as ideas only:** one ink on grey paper; dithering as the texture layer; full-bleed colour bands; rules that show the grid; large confident sans headings; square controls; generous empty space.
- **Left out:** its typefaces (commercial licences), its monospace uppercase text, bracket links, section codes, scrambled text, tilted cards, and dithered photographs. Nothing was copied: no asset, no code, no image, no layout.

## Agent Prompt Guide

Quick Color Reference:
- Cobalt `#1B2EB0` — the one ink: headings, rules, buttons, panels, print ground
- Deep Cobalt `#14228A` — lead paragraphs, hover
- Slate `#363E6B` — body text
- Paper `#EEF0F3` — page ground
- Light Paper `#F7F8FA` — alternate band
- Sheet White `#FFFFFF` — forms, calculator, text on cobalt
- Hairline `#B9BEE0` — row separators
- Cobalt Wash `#DADFF6` — text selection and light fills
- Soft White `#C9CFF5` — secondary text on cobalt

Example prompts:
- Create a section on Paper that hangs from a 1px Cobalt rule: a Cobalt 14px/500 sentence-case side label in columns 1–3, an Instrument Sans 460 heading at `clamp(2rem, 4.2vw, 3.75rem)` with -0.032em tracking in columns 4–12, then rows separated by Hairline with a Cobalt 19px/500 title and Slate 16px text.
- Create a full-bleed Cobalt band with a Sheet White heading, Soft White 16px text, Panel Rule hairlines and one square Sheet White button with a Cobalt 14px/500 label, 48px tall.
- Create a decision table: rows separated by Hairline, the first hanging from a Cobalt rule; at left a Cobalt 14px number, a Cobalt 19px/500 title and Slate 16px text; at right, behind a vertical Hairline, one question in Cobalt 22px/500 with -0.02em tracking.
- Place a dither print: fixed pixel size at exactly 2× its PNG size, `image-rendering: pixelated`, 86% opacity, on Cobalt, cropped by an `overflow: hidden` container, `alt=""`.

Before you hand work back, check:
1. Is there any colour on the page that is not in the table above (other than the red of a form error)?
2. Is there any monospace, uppercase, italic or letter-spaced text?
3. Is there any shadow, gradient, rounded corner, tilt or arrow on a button?
4. Is every picture one of the prints, shown at exactly 2×, with no caption? Is there any mock-up of a screen or a document?
5. Does any body text sit on top of dots?
6. Did you add or change any words, numbers, names or claims? Copy is approved separately; change none of it.
7. Are all tap targets at least 44px, and is there no horizontal scroll at 390px and 1440px?

## Quick Start

### CSS Custom Properties

```css
:root {
  --ink: #1b2eb0;
  --ink-soft: #14228a;
  --text-muted: #363e6b;
  --text-faint: #555c85;
  --surface: #eef0f3;
  --canvas: #f7f8fa;
  --surface-muted: #e0e3e8;
  --surface-raised: #ffffff;
  --line: #b9bee0;
  --line-strong: #1b2eb0;
  --line-input: #1b2eb0;
  --signal: #4458e0;
  --signal-strong: #1b2eb0;
  --signal-on-ink: #d6dcfa;
  --signal-soft: #dadff6;
  --human: #1b2eb0;
  --human-soft: #dadff6;
  --human-strong: #14228a;
  --on-ink: #ffffff;
  --on-ink-muted: #c9cff5;
  --ink-surface: #2439c2;
  --ink-line: #5f6dcb;
  --error: #a12623;

  --font-sans: "Instrument Sans Variable", "Instrument Sans", "Avenir Next", sans-serif;
  --font-display: var(--font-sans);

  --radius-xs: 0;
  --radius-control: 0;
  --radius-cta: 0;
  --radius-module: 0;
  --radius-artifact: 0;

  --shadow-lifted: none;
  --shadow-sheet: 0 0 0 1px #1b2eb0;
}
```
