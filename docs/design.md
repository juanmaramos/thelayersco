# Layers — Design Reference ("One Ink")

**Status:** Canonical. This is the visual source of truth for thelayersco.com.
**Direction:** One Ink. Live in production since 4 December 2026. It replaces the earlier "Operational Casefile" direction, which is retired.
**Company source of truth:** [`company-context.md`](./company-context.md)
**Implementation contract:** [`design-system/handover/README.md`](../design-system/handover/README.md)
**Token values:** [`design-system/handover/tokens.css`](../design-system/handover/tokens.css) (the only place values live)
**Print generator:** [`design-system/prints/make_prints.py`](../design-system/prints/make_prints.py)

> One ink on paper. Cobalt carries the type, the rules, the panels and the pictures; cool off-white paper carries everything else. Pictures are our own drawings of paperwork, printed as dots. There are no mock-ups.

## Style statement

**Name:** One Ink. **Style family:** Swiss / International Typographic Style, with the look of a technical drawing set and a one-colour print.

Layers looks like the working documents of a careful team: one sans-serif family, one cobalt ink on cool off-white paper, large tight sentence-case headlines set flush left, and ruled rows instead of cards. Hierarchy comes from size, space and rules, not from extra colours, weights or effects. Pictures are our own dithered prints of paperwork.

**What it is:** restrained, ordered, plain-spoken, and confident through scale and white space.

**What it is not:**
- Not brutalist. We do not use rough defaults, clashing colours or deliberately broken layouts.
- Not editorial-serif. There is no serif and no italic on any live page.
- Not "AI product" styling. No gradients, glow, glass, floating cards, mock-ups of software, or abstract AI imagery.
- Not decorative. If an element does not help someone understand or act, it is removed.

**If it needs to be bolder,** make the type larger and tighter, use more full-bleed cobalt fields and leave more empty space. Do not add a second colour, a second typeface or effects. Any change to this statement is a design decision and is recorded in LayerOS.

**Theme:** light

## Purpose

Layers is a small senior team that redesigns one manual workflow with the people who run it and builds the tested system that runs it. The site must let a COO, a People or Workforce leader, or a professional-services leader understand three things by scanning:

1. the company redesigns a complete operating workflow, not a software feature;
2. the work begins with one bounded process and a measured baseline;
3. evidence, exceptions and accountable human judgment stay visible.

The site leads with the business result (`Turn manual workflows into production systems.`), never with model names, agents, prompts or developer tooling.

**Scan-first rule.** A page is a decision interface, not a company brief. Each viewport has one job. The headings alone tell the story. At most one short lead paragraph per section. Three or four concrete items beat an exhaustive list. Do not make up for missing customer proof with decoration, invented numbers or generic AI imagery.

**Copy is not design.** Words, claims, numbers, names and product lists are approved separately in LayerOS. A design change never adds or rewrites a claim.

## The idea

The site should look like the working documents of the team: a drawing set, not a brochure. One cobalt ink is used for display type, rules, buttons, full-bleed panels and imagery. Paper is a cool off-white ("mist"). There is no second hue, no gradient, no shadow and no rounded corner. Imagery is a small set of 1-bit dithered prints that we generate ourselves from scenes of case papers, so a page shows real work without a literal flowchart. Where there is no print, type and rules carry the section.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Cobalt | `#1B2EB0` | `--ink`, `--signal-strong`, `--line-strong`, `--line-input`, `--human` | The one ink. Headings, labels, rules, input outlines, primary buttons, full-bleed panels, the ground of prints, links, focus ring |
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

Hex is the source; the OKLCH twins live in the same token file. Token names are read by code (`website/src/lib/design-tokens.ts`): change values, never rename or delete a name.

Checked contrast: Cobalt on Paper 8.9:1, on Light Paper 9.6:1, on Sheet White 10.2:1. Slate on Paper 8.9:1. Faint Slate on Paper 5.7:1, on Paper Shade 5.0:1. Sheet White on Cobalt 10.2:1. Soft White on Cobalt 6.7:1. These are the only text pairs allowed.

Rules that follow from the numbers:

- Never use Hairline alone as the edge of a control; inputs are outlined in Cobalt.
- Never use Mid Cobalt, Tint or Panel Rule as text on paper.
- On cobalt, text is Sheet White or Soft White and nothing else.

## Typographic philosophy

One family does everything. Instrument Sans runs from 12px legal text to a 96px headline, so hierarchy comes from size and space, not from switching typeface, weight or case. Headlines behave like the title block of a drawing: large, tight, sentence case, set low and left, and allowed to run three or four lines. Everything under them is plain: one lead paragraph, then ruled rows.

There are three registers and no others:

1. **Statement** — display and chapter headings, and the one large sentence a section must land.
2. **Title** — 19px/500 cobalt, the name of a row.
3. **Text** — 16px Slate.

Labels are the same family in sentence case at 13–14px. We deliberately do not use the second "technical" register that many editorial sites use (monospace, uppercase, letter-spaced micro-labels). It reads as costume on a site about operations, and it is the fastest way to look machine-made.

### Instrument Sans Variable — the only family · `--font-sans`, `--font-display`
- **Licence:** SIL Open Font Licence, self-hosted through Fontsource
- **Weights:** 400 body, 460 section headings, 500 display, titles, labels and buttons, 600 inline emphasis
- **Not used on any live page:** Newsreader (serif) and IBM Plex Mono. Their tokens still exist for old, unrouted components; do not use them in new work. No italics. No uppercase labels. No letter-spaced caps.

### Type scale

| Role | Weight | Size | Line height | Letter spacing | Class |
|------|--------|------|-------------|----------------|-------|
| display (H1) | 500 | `clamp(2.75rem, 6.6vw, 6rem)` | 0.98 | -0.04em | `.type-display` |
| chapter (H2) | 460 | `clamp(2rem, 4.2vw, 3.75rem)` | 1.04 | -0.032em | `.type-chapter` |
| statement | 500 | `clamp(1.375rem, 2.3vw, 2rem)` | 1.2 | -0.02em | utilities |
| decision | 500 | 1.375rem (1.125rem on small screens) | 1.25 | -0.02em | utilities |
| figure | 500 | set by context | 0.95 | -0.045em, tabular numerals | `.type-figure` |
| title (H3) | 500 | 1.1875rem | 1.35 | -0.015em | `.type-title` |
| lead | 400 | 1.125rem | 1.6 | 0 | `text-lg` |
| body | 400 | 1rem or 0.9375rem | 1.6 | 0 | — |
| side label | 500 | 0.875rem | 1.4 | 0 | `.side-label` |
| small label | 500 | 0.8125rem | 1.4 | 0 | `.operational-label` |
| button | 500 | 0.875rem | 1 | 0 | — |

Smallest text is 0.75rem, for legal microcopy only. Headings use `text-wrap: balance`. Measure: lead 44–56ch, body 54–58ch.

## Tokens — Spacing & Shapes

**Base unit:** 4px. **Density:** open. Sections breathe; rows are tight.

**Spacing scale:** `--space-1` 4px, `-2` 8px, `-3` 12px, `-4` 16px, `-5` 20px, `-6` 24px, `-8` 32px, `-10` 40px, `-12` 48px, `-16` 64px, `-20` 80px, `-24` 96px, `-32` 128px.

**Radius:** 0 everywhere (`--radius-xs`, `--radius-control`, `--radius-cta`, `--radius-module`, `--radius-artifact`). The only round thing is a radio dot.

**Shadows:** none. `--shadow-lifted` is `none`; `--shadow-sheet` is a 1px cobalt outline and is not used on any live page.

**Layout:**

- Content width 77.5rem (`--content`); gutters 20px, 32px, 48px.
- 12 columns, 24px gap. Side label in columns 1–3, content in 4–12.
- A section hangs from a 1px cobalt rule: 24–32px above the heading, 80–128px below the content.
- Breakpoints: `sm` 736px, `md` 992px, `lg` 1184px.
- Call-to-action buttons are 48px tall; anything tappable is at least 44px.

## Surfaces

| Level | Name | Value | Purpose |
|-------|------|-------|---------|
| 0 | Paper | `#EEF0F3` | Page ground, header, sub-page hero |
| 0 | Light Paper | `#F7F8FA` | Alternate section band |
| 1 | Sheet White | `#FFFFFF` | Form and calculator panels |
| 2 | Cobalt | `#1B2EB0` | Homepage hero, one offer band per page, footer, print tiles, primary buttons |

## Elevation

There is none. Depth is a change of ground (Paper, Sheet White, Cobalt) and 1px rules. A form or calculator is a white sheet under a cobalt rule. The page should read as a printed plate, not a glassy app.

## Components

### Header bar
**Role:** site navigation
A 68px Paper bar. Cobalt wordmark at left, Slate 14px links, one outlined cobalt button at right (44px tall, square). A cobalt hairline appears under it on scroll.

### Cobalt hero (homepage)
**Role:** opening statement
Full-bleed Cobalt. Display H1 in Sheet White, at most 11ch wide, set low and left. Lead paragraph at most 44ch: first sentence Sheet White 600, the rest Soft White. One Sheet White button with cobalt text, one white underlined text link. The casework print is a hero-scale picture at every desktop width and never shares space with body text:

| Viewport | Print | Shown at | Position |
|----------|-------|----------|----------|
| 1184px and up | `casework` | 960 × 760 | bottom, right edge slides off as the window narrows; hero is at least 760px tall |
| 992–1183px | `casework-mid` | 640 × 620 | bottom-right corner; the run comes down more steeply so it clears the text |
| under 992px | `casework-narrow` | 420 × 270 | a band above the text, right-aligned |

At 992 × 700 and 1100 × 800 the hero buttons stay above the fold.

### Paper hero (inner pages)
**Role:** opening statement of a page that is not the homepage
On Paper, under the header. Side label, then display H1 in Cobalt across columns 1–8 with the lead paragraphs in columns 9–12, aligned to the bottom of the H1. Below, a cobalt rule with one Statement and the primary button. No print: an inner page does not repeat the homepage hero.

### Dither print
**Role:** the only imagery
A 1-bit PNG of white dots, shown at 86% opacity on Cobalt. Each dot cell is exactly 2 CSS pixels. Rendered with `image-rendering: pixelated` at exactly twice its pixel size; never stretched, never fluid. A container crops it instead. Decorative: empty `alt`, `aria-hidden`. Use the `DitherPrint` component.

### Print tile
**Role:** a picture beside a list
A square-cornered Cobalt tile (aspect 480:560, at most 480px wide) with one print centred and cropped by the tile, in columns 1–5; a ruled list in columns 6–12. No caption, no frame, no label.

### Outcomes row
**Role:** the four results under the hero
Four columns hanging from the hero's bottom edge, divided by 1px cobalt vertical rules. Title in Cobalt, one line of Slate text. On small screens it becomes a ruled list.

### Section head
**Role:** start of every section
A 1px cobalt rule across the content width. Side label (Cobalt, sentence case) at left, chapter heading at right, optional lead in Deep Cobalt.

### Ruled list
**Role:** rows of title plus explanation
Rows separated by Hairline; the first row hangs from a cobalt rule. Title in Cobalt 500 in three columns, text in Slate in six. A true sequence may carry a Cobalt 14px tabular number before the title; anything else has no number. No cards, no icons, no bullets.

### Decision table
**Role:** steps that each end in a decision (How we work)
A ruled list in columns 4–12. Each row: Cobalt number, title and Slate description at left; at right, behind a vertical Hairline, the decision question in Cobalt 22px/500 with -0.02em tracking. On small screens the question sits under the description at 18px. No header row, no icons, no sample data.

### Before and after
**Role:** one comparison (Today / After the pilot)
One row hanging from a cobalt rule. Left: small Slate label and Slate text. Right, behind a vertical Hairline: small Cobalt label and the "after" sentence in the decision style. On small screens the two stack with a Hairline between them.

### Statement
**Role:** the one sentence a section must land
A single sentence at `clamp(1.375rem, 2.3vw, 2rem)`, weight 500, line height 1.2, -0.02em tracking, hanging from a 1px rule. On cobalt it is Sheet White under a white rule. At most one per section.

### Cobalt band
**Role:** the offer; once per page
Full-bleed Cobalt. Side label in Soft White, Sheet White chapter heading and Soft White text at left; a Statement at right, aligned to the bottom; inverse button where there is an action; then three ruled columns (title, Soft White text). No picture.

### Platform row
**Role:** where a workflow can run
A small label, then the product names at 13px/500 in one line (two columns on small screens), 28px apart, with no separators. A vendor mark, where shown, is 14px, one colour (`currentColor`: Sheet White on cobalt, Cobalt on paper) and sits 6px before its name. A name may appear without a mark. Whenever marks are shown, the line "Product names and marks belong to their owners." follows in 12px. Vendor marks are third-party trademarks: see `website/ASSET-LICENSES.md` before adding or changing one.

### Primary button
**Role:** main action on paper
Square, Cobalt fill, Sheet White 14px/500 sentence-case label, 48px tall, 20px side padding. Hover is Deep Cobalt. No arrow, no brackets, no icon.

### Inverse button
**Role:** main action on cobalt
Square, Sheet White fill, Cobalt label. Focus ring is a 2px cobalt gap then a 2px white ring.

### Text link
**Role:** secondary action
Cobalt 500 with a 1px underline at 40% that goes solid on hover; 44px tall hit area. On cobalt it is white.

### Accordion
**Role:** questions
Rows separated by Hairline under a cobalt rule. Question in Cobalt 500 with a small chevron at right; answer in Slate. 220ms ease-out.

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
- Let type do the work. Set H1 and H2 large, tight and in sentence case, flush left, and let them run three or four lines. Do not add weight to make up for size.
- Hang every section from a 1px cobalt rule. Use vertical rules only to divide true columns.
- Break a run of paper sections with one full-bleed cobalt band. Never put two cobalt bands next to each other.
- Show work through prints of paperwork. Where there is no print, let type and rules carry the section.
- Keep corners square and surfaces flat.
- Keep every tappable thing at least 44px tall and wide.
- Write labels as plain words in sentence case.

### Don't (anti-slop rules)
- No second accent colour. No amber, no green ticks, no gradient, no glow, no glass.
- No monospace type, no uppercase labels, no letter-spaced caps, no numbered eyebrows such as `01 / STRATEGY`.
- No bracket buttons such as `[ LEARN MORE → ]`, no arrows on buttons, no section codes such as `[OCI.2]`.
- No rotated or vertical labels, and no two-word headings split across the page.
- No scramble, glitch, typewriter or counting-number text effects.
- No tilted cards, no floating cards, no drop shadows, no rounded cards. Do not box content: rows and rules, not cards.
- No centred headlines.
- No italic taglines, no figure captions such as "FIG. 1" or "PLATE 2".
- No literal flowchart, swimlane or node-and-arrow diagram as illustration.
- No mock-ups of software screens, chat or assistant windows, dashboards or sample documents, however tidy.
- No dotted globes, particles, starfields, isometric layer stacks, or any abstract "AI" picture.
- No ASCII character art. Prints are dots, never letters or symbols.
- No stock photos, no photos of people or offices, no AI-generated images.
- No client names, logos, numbers or results in any picture.
- No body text on top of a print.
- Never scale a print by a non-whole factor.
- No numbers on lists that are not sequences.

## Imagery

Imagery is one family: **one-ink prints**.

- **Subject:** the paperwork of a workflow. Loose case papers, a registered run of the same form, a squared stack with index tabs. The subject is always our own scene of documents, never a diagram and never an abstract shape.
- **How they are made:** `design-system/prints/make_prints.py` draws each scene in code (sheets in perspective, greeked lines, soft shadows, a light field) and converts it with an 8×8 ordered (Bayer) dither to a 1-bit PNG. Ordered dithering is a published technique; the scenes and the code are ours. There is no source photograph and no third-party asset. The script is deterministic: running it again must reproduce every PNG byte for byte.
- **Current prints:** `casework` (homepage hero, 1184px and up: loose papers at the far end come into one even run and end in one clear sheet), `casework-mid` (the same scene, steeper, for 992–1183px), `casework-narrow` (under 992px), `handover` (a squared stack with tabs: the pack the team takes over; used in "What you get" on the homepage and "What we deliver" on the workflow-pilot page).
- **Rules:** white dots on Cobalt only. Dot cell 2 CSS pixels. A print bleeds off an edge or fills a square cobalt tile; it never floats in a frame with a caption. Marks on a sheet are bars and squares, never readable words. At most three prints on a page.
- **New prints:** add a scene function to the script. Do not dither photographs, screenshots or anything we did not draw.

There is no second kind of picture: no interface mock-ups and no sample documents. Vendor marks in the platform row are trademarks shown beside a name, not imagery.

## Layout

A text-led page on a 12-column grid. The homepage hero is the only place where type and picture overlap. After it, every section repeats one pattern: cobalt rule, side label at left, large heading and content at right. Rhythm comes from full-bleed cobalt bands separated by paper sections: on the homepage the hero, the pilot band and the footer; on an inner page one band and the footer. Columns of equal items are divided by vertical rules; rows by hairlines. Empty space is left empty.

**Homepage order:** hero and outcomes, the problem, who we help, workflow examples, how we work, what you get, workflow pilot band, estimate, questions, get in touch.

**Workflow-pilot page order:** paper hero, process before platform, build options band, before and after, good first workflows, what we deliver, the four pilot steps, questions, discuss.

**Talent page order:** paper hero, roles we help with (two groups, Technical and Business and operations, each under a small h3 label), how it works with a short enquiry form (no email address or mailto on the page); no cobalt band, print or animation. Reached from the footer only; `src/lib/talent.ts` holds the privacy, other-roles and indexing switches.

Do not add a long measurement lesson, duplicate step lists, an exhaustive service inventory or detailed technical architecture to a marketing page.

## Motion

- One moment only: the hero print "develops" from top to bottom in stepped passes (`clip-path`, 900ms, `steps(14)`, 150ms delay), like a plotter pass.
- State changes (hover, focus, accordion) use 220ms ease-out.
- Nothing loops. Nothing moves on scroll. No text animation of any kind.
- With `prefers-reduced-motion: reduce` the print is simply there.

## Accessibility and responsive behaviour

- WCAG AA at minimum; the pairs listed under Colors are the only text pairs allowed.
- One H1 per page; logical heading order.
- Focus ring: 2px Cobalt outline with 3px offset on paper; 2px white on cobalt.
- Tap targets at least 44×44px.
- Prints and vendor marks are decorative and hidden from assistive technology; the name is always text.
- No horizontal scroll at 390, 768, 992, 1184 or 1440px, or at 200% zoom. Images have fixed sizes, so nothing shifts on load.
- Sticky-header anchors carry a scroll margin.
- Form errors are connected to their fields, and a form with no endpoint says so.

## Code

- Framework-standard folders under `website/src/`: `app/` routes and global styles; `components/ui/` shadcn primitives only; `components/site/` header, footer and shared rows; `components/version-two/` the homepage; `components/workflow-launch/` the workflow-pilot page; `components/illustrations/prints/` the print component; `components/forms/` and `components/calculator/`; `lib/` configuration, analytics, validation.
- The retired `components/sections/` and earlier illustration files have been deleted. `/v2`, `/v2/colorflow` and `/v2/still-life` redirect to `/`.
- Server Components by default; client components only for interaction.
- Do not make a generic `Card`. Extract a component only when meaning, behaviour and visual contract repeat.
- When a token changes, change `design-system/handover/tokens.css` and this file together.

## Release gate

Before release, confirm:

- the offer is understandable without scrolling, and each section from its heading alone;
- no invented proof: no fake metrics, clients, biographies, prices, timelines, or legal, security or deployment claims;
- the seven checks at the end of the Agent prompt guide pass;
- navigation, mobile sheet, form states, keyboard use, reduced motion, contrast and zoom pass;
- no horizontal overflow, console errors, hydration errors or missing assets;
- typecheck, lint, tests and the production build pass.

## References: what we took, and what we left

Reference studied: the Outsource Consultants site (oci.madebybuzzworthy.com) and a style extraction of it.

- **Taken, as ideas only:** one ink on grey paper; a single family from small text to poster-size headings; full-bleed colour bands that interrupt paper sections; hairline rules instead of cards; square controls; no elevation; generous empty space; dithering as the texture layer.
- **Left out:** its typefaces (commercial licences), its monospace uppercase micro-labels, bracket links, section codes, rotated side labels, split two-word headings, scrambled text, tilted cards, dithered photographs, and its rule against imagery (we use our own prints). Nothing was copied: no asset, no code, no image, no layout.

**Kin, for orientation and never to copy:** Swiss editorial broadsides; architectural drawing sets and their title blocks; one-colour risograph and offset printing; the ordered-dither pictures of early bitmap screens.

## Agent prompt guide

Quick colour reference:
- Cobalt `#1B2EB0` — the one ink: headings, rules, buttons, panels, print ground
- Deep Cobalt `#14228A` — lead paragraphs, hover
- Slate `#363E6B` — body text
- Paper `#EEF0F3` — page ground
- Light Paper `#F7F8FA` — alternate band
- Sheet White `#FFFFFF` — forms, calculator, text on cobalt
- Hairline `#B9BEE0` — row separators
- Cobalt Wash `#DADFF6` — text selection and light fills
- Soft White `#C9CFF5` — secondary text on cobalt
- Primary action: Cobalt fill on paper, Sheet White fill on cobalt

Example component prompts:

1. **Section.** On Paper, a 1px Cobalt rule across the content width. Under it, a Cobalt 14px/500 sentence-case side label in columns 1–3 and an Instrument Sans 460 heading at `clamp(2rem, 4.2vw, 3.75rem)`, line height 1.04, -0.032em tracking, at most 21ch, in columns 4–12. Optional lead: 18px/1.6 Deep Cobalt, at most 56ch.
2. **Ruled list.** In columns 4–12, rows separated by 1px Hairline `#B9BEE0`, the first hanging from a Cobalt rule, 24px above and below each row. Title in Cobalt 19px/500 in three columns; text in Slate 16px/1.6 in six columns, at most 58ch. On small screens the text sits under the title.
3. **Decision table.** Rows separated by Hairline, the first hanging from a Cobalt rule. At left a Cobalt 14px tabular number, a Cobalt 19px/500 title and Slate 16px text; at right, behind a vertical Hairline, one question in Cobalt 22px/500 with -0.02em tracking.
4. **Cobalt band.** Full-bleed `#1B2EB0`, 64–96px above and below. Left seven columns: Soft White 14px label, Sheet White heading. Right five columns, aligned to the bottom: one sentence at `clamp(1.375rem, 2.3vw, 2rem)`/500/1.2 in Sheet White under a 1px white rule. Then a Panel Rule `#5F6DCB` hairline and three columns of Sheet White 19px/500 titles with Soft White 15px text. One square Sheet White button with a Cobalt 14px/500 label, 48px tall.
5. **Print tile and list.** A square-cornered Cobalt tile, aspect 480:560, at most 480px wide, in columns 1–5, with one `DitherPrint` centred and cropped by `overflow: hidden`. In columns 6–12, a ruled list of Cobalt 19px/500 lines.
6. **Dither print.** Fixed pixel size at exactly 2× its PNG size, `image-rendering: pixelated`, 86% opacity, on Cobalt, cropped by an `overflow: hidden` container, `alt=""`.
7. **Form panel.** Sheet White under a 1px Cobalt rule. Cobalt 14px/500 labels, square inputs with a 1px Cobalt outline, 44px tall, a square Cobalt button 48px tall.

Before you hand work back, check:
1. Is there any colour on the page that is not in the table above (other than the red of a form error)?
2. Is there any monospace, uppercase, italic, rotated or letter-spaced text?
3. Is there any shadow, gradient, rounded corner, tilt, card box or arrow on a button?
4. Is every picture one of the prints, shown at exactly 2×, with no caption? Is there any mock-up of a screen or a document?
5. Does any body text sit on top of dots?
6. Did you add or change any words, numbers, names or claims? Copy is approved separately; change none of it.
7. Are all tap targets at least 44px, and is there no horizontal scroll at 390, 992, 1184 and 1440px?

## Quick start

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

This block is a reading aid. The values that ship are in `design-system/handover/tokens.css`; never paste them into application code.

## Direction changes

- **4 December 2026 — One Ink becomes canonical.** Approved by deployment. Cobalt on mist paper, one family, square and flat, dithered prints, no mock-ups. Decision table and Statement replace the last interface mock-ups. The workflow-pilot page follows the same system. Platform row carries one-colour vendor marks at the owner's request. Brand permissions have not been requested; see `website/ASSET-LICENSES.md`.
- **Retired:** Operational Casefile (inline SVG casefiles, serif display, mono operational labels, ochre and green states) and, before it, Operational Blueprint. Their components were deleted on 7 December 2026; their rules no longer apply.
