---
name: Rhyila Portfolio
description: Quiet theatre before curtain rise—warm espresso grounds, ivory typography, and honey-gold architectural hairlines in plain HTML and CSS.
colors:
  espresso-ground: "#19120e"
  espresso-surface: "#231a14"
  espresso-inset: "#2a1f18"
  espresso-hover: "#35271e"
  ivory-ink: "#f7efe2"
  parchment-body: "#e1d3be"
  sand-muted: "#cbb698"
  honey-gold: "#ebc072"
  honey-gold-hover: "#f6d594"
  amber-fill: "#e4b461"
  amber-fill-hover: "#efc579"
  espresso-ink: "#17100c"
  focus-gold: "#f7d996"
  gold-hairline: "rgba(235, 192, 114, 0.22)"
  gold-arch: "rgba(235, 192, 114, 0.44)"
  amber-glow: "rgba(168, 108, 52, 0.06)"
typography:
  display:
    fontFamily: "\"Iowan Old Style\", \"Palatino Linotype\", Palatino, \"Book Antiqua\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(3.15rem, 13vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "\"Iowan Old Style\", \"Palatino Linotype\", Palatino, \"Book Antiqua\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(1.75rem, 4vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "\"Iowan Old Style\", \"Palatino Linotype\", Palatino, \"Book Antiqua\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(1.3rem, 2.6vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0em"
  lead:
    fontFamily: "\"Iowan Old Style\", \"Palatino Linotype\", Palatino, \"Book Antiqua\", Georgia, \"Times New Roman\", serif"
    fontSize: "clamp(1.2rem, 2.8vw, 1.55rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  body:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  control:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "0.01em"
  caption:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.14em"
rounded:
  sharp: "2px"
spacing:
  container-gutter: "clamp(1rem, 4vw, 2.75rem)"
  section-block: "clamp(2.75rem, 6vw, 4.5rem)"
  folio-pad: "clamp(1.35rem, 3.8vw, 2.35rem)"
  stack-gap: "1.75rem"
  grid-gap: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.amber-fill}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.sharp}"
    padding: "0.72rem 1.35rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.amber-fill-hover}"
    textColor: "{colors.espresso-ink}"
  button-secondary:
    backgroundColor: "{colors.espresso-inset}"
    textColor: "{colors.ivory-ink}"
    rounded: "{rounded.sharp}"
    padding: "0.72rem 1.35rem"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.espresso-hover}"
    textColor: "{colors.honey-gold-hover}"
  welcome-next:
    backgroundColor: "{colors.espresso-inset}"
    textColor: "{colors.ivory-ink}"
    rounded: "{rounded.sharp}"
    padding: "0.58rem 1.05rem"
    height: "44px"
  folio-card:
    backgroundColor: "{colors.espresso-surface}"
    textColor: "{colors.parchment-body}"
    rounded: "{rounded.sharp}"
    padding: "{spacing.folio-pad}"
  excerpt-block:
    backgroundColor: "{colors.espresso-inset}"
    textColor: "{colors.ivory-ink}"
    rounded: "0 2px 2px 0"
    padding: "1.25rem 1.4rem"
---

# Design System: Rhyila Portfolio

## Overview

**Creative North Star: "Quiet Theatre Before Curtain Rise"**

The portfolio is composed like an intimate theatre hall moments before curtain rise: a deep espresso room washed by a restrained warm stage glow, ivory typography carrying quiet authority, and hairline honey-gold rules framing the reading column. Structural accents—the brand mark, numbered section rails, and ledger dividers—recede into tonal and line craft rather than competing with the writing.

Every visual choice prioritizes first-paint legibility with zero external dependencies. Classic system serifs anchor the voice and headings; system sans-serif carries explanatory prose, navigation, and uppercase micro-labels. Confirmed v1 anti-references: no empty portrait placeholders or mock silhouettes, no remote web fonts, no CSS frameworks, no blurred drop shadows, and no hidden mobile hamburger drawers.

**Key Characteristics:**
- Warm espresso tonal layering (`#19120e` -> `#231a14` -> `#2a1f18` -> `#35271e`) lit by subtle radial amber stage-light washes.
- Crisp 2px architectural geometry paired with hairline honey-gold dividers and a softly lit full-length portrait.
- Editorial pairing of system serifs (`Iowan Old Style` / `Palatino` / `Georgia`) for voice and system sans-serif for structure.
- Flat, shadowless elevation where tonal steps, thin borders, and whitespace define hierarchy.

## Colors

A single warm honey-gold accent lights a four-step espresso dark ground and three-step warm ivory ink ramp.

### Primary
- **Honey Gold** (`#ebc072`): Inline links, section numbers, Roman numeral indices, `<dt>` labels, brand mark, and left accent rails.
- **Honey Gold Hover** (`#f6d594`): Hover color for links, nav items, secondary buttons, and welcome controls.
- **Amber Fill** (`#e4b461`): Solid fill for the primary hero CTA and keyboard skip link.
- **Amber Fill Hover** (`#efc579`): Hover fill for the primary button.
- **Focus Gold** (`#f7d996`): High-visibility 3px `:focus-visible` ring across all focusable elements.
- **Gold Hairline** (`rgba(235, 192, 114, 0.22)`): Section dividers, header rule, ledger borders, and card outlines.
- **Gold Arch** (`rgba(235, 192, 114, 0.44)`): Secondary button borders, 2px folio top crowns, and nav hover underlines.
- **Amber Glow** (`rgba(168, 108, 52, 0.06)`): Low-opacity ambient stage-light radial gradient stops on `body`.

### Neutral
- **Espresso Ground** (`#19120e`): Root document canvas beneath ambient radial light pools.
- **Espresso Surface** (`#231a14`): Elevated editorial containers (`.folio`, `.welcome`).
- **Espresso Inset** (`#2a1f18`): Nested surfaces (`.excerpt`, secondary and welcome buttons).
- **Espresso Hover** (`#35271e`): Hover surface for dark framed buttons.
- **Ivory Ink** (`#f7efe2`): Display name, headings, statements, principles, excerpts, and dark-button labels.
- **Parchment Body** (`#e1d3be`): Running prose, navigation links, and explanations.
- **Sand Muted** (`#cbb698`): Eyebrow metadata and colophon text.
- **Espresso Ink** (`#17100c`): High-contrast dark ink on solid amber fills.

### Named Rules
**The Stage-Light Restraint Rule.** Keep saturated amber fills limited to one primary CTA per viewport (`.button-primary`) and `.skip-link`; everywhere else, use honey gold only as ink, 1px–3px rules, or subtle ambient washes.

**The Warm Neutral Ramp Rule.** Never introduce pure `#000000` or `#ffffff`; stay on the warm espresso-to-ivory ramp for WCAG AA contrast without harsh glare.

## Typography

**Display & Editorial Serif:** `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Times New Roman", serif` — carries the author's name, headings, statements, and fiction with zero font-download latency.

**Body & Structural Sans:** `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` — keeps prose, navigation, controls, and micro-labels crisp across zoom levels.

### Hierarchy
- **Display** (`400`, `clamp(3.15rem, 13vw, 6rem)`, line-height `0.98`, tracking `-0.02em`): Hero `h1` author name only.
- **Headline** (`400`, `clamp(1.75rem, 4vw, 2.25rem)`, line-height `1.15`, tracking `-0.01em`): Major section headings (`h2`).
- **Title** (`400`, `clamp(1.3rem, 2.6vw, 1.6rem)`, line-height `1.25`): Discipline and folio headings (`h3`).
- **Lead / Statement** (`400`, `clamp(1.2rem, 2.8vw, 1.55rem)` hero; `clamp(1.35rem, 3vw, 1.75rem)` about, line-height `1.45`): Short opening statements capped at `34ch`–`46ch`.
- **Body** (`400`, `1.0625rem`, line-height `1.65`, measure `max-width: 64ch`): Standard reading copy.
- **Control** (`500`–`600`, `0.9375rem`, line-height `1.2`–`1.3`): Navigation links, buttons, skip link, and back-to-top link.
- **Caption** (`400`, `0.875rem`, line-height `1.5`): Footer colophon.
- **Label** (`500`–`600`, `0.75rem`, uppercase, tracking `0.12em`–`0.18em`): Section numerals (`01`–`04`), eyebrows, inline markers, and `<dt>` terms.

### Named Rules
**The Two-Voice Split Rule.** Set statements, headings, principles, and fiction in serif; set explanations, metadata, labels, and navigation in sans so voice and structure separate cleanly.

## Layout

The page opens with the hostess in her own light. Follow her gaze to her name, read one sentence and choose whether to explore her work or hear her speak. The section below changes to a quieter reading rhythm. Keep the name and example titles legible as text.

Use the existing espresso ground #19120e, ivory heading #f7efe2, warm body #e1d3be and honey accent #ebc072. Keep gold strongest on the portrait and primary link. The small mark beside the name echoes the two curves of her fringe. Use the local old-style serif stack for the name, section heads and voice. Use the system sans for controls and explanation. Keep lines within about 67 characters.

One persistent stage spans all five destinations. Keep the hostess fixed left as the right column scrolls. On portrait phones reserve a shallow upper stage above the scrolling copy. Let the navigation underline track the reader’s position. Preserve the room around her shoes. Use thin rules to separate the welcome and reading sections. Keep the navigation visible and the focus ring easy to see. The approved art supplies the texture. No second ornamental arch over the portrait.

The room is at most 80rem wide. The left column takes 46% on desktop. Stack the portrait above the text on portrait screens up to 48rem wide and all screens up to 36rem. Reserve space for the fixed navigation and portrait when following anchors.

## Elevation & Depth

**No box-shadows** (`box-shadow: none` everywhere). Depth comes solely from the four espresso surface steps (`#19120e` -> `#231a14` -> `#2a1f18` -> `#35271e`), hairline gold borders, and two low-opacity radial spotlight washes on `body`.

### Named Rules
**The Flat-Stage Rule.** Never add blurred drop shadows to cards, buttons, or blocks; separate layers exclusively with espresso surface tones and 1px–3px gold rules.

## Shapes

- **Radius:** Tight `2px` across buttons, focus rings, skip link, folios, and welcome card; `0 2px 2px 0` on inset writing excerpts.
- **Borders:** `1px solid var(--line-soft)` framing, `2px solid var(--line-arch)` folio crowns, `2px`–`3px solid var(--accent)` left callout bars.
- **Motif:** Two curves beside the name echo the fringe in the portrait.

## Components

### Primary Button
Warm solid-gold anchor (`.button-primary`): `2px` radius, `min-height: 44px`, `padding: 0.72rem 1.35rem`, Amber Fill (`#e4b461`) ground, Espresso Ink (`#17100c`) text. Hover shifts to `#efc579` with `-1px` lift (`160ms ease`); `:focus-visible` shows `3px solid #f7d996` (`3px` offset).

### Secondary Button
Framed dark action (`.button-secondary`): `2px` radius, `min-height: 44px`, `padding: 0.72rem 1.35rem`, Espresso Inset (`#2a1f18`) ground, `1px solid var(--line-arch)` border, Ivory Ink label. Hover shifts to `#35271e` fill, `#f6d594` text/border, and `-1px` lift.

### Always-Visible Navigation
Single-row wrapping header (`.site-header`, `.site-nav`): `1px solid var(--line-soft)` bottom border, serif Ivory brand (`1.35rem`), sans Parchment links (`0.9375rem`) with transparent bottom border turning `var(--line-arch)` and `#f6d594` on hover.

### Folio Card
Editorial container (`.folio`): `2px` radius, `padding: clamp(1.35rem, 3.8vw, 2.35rem)`, Espresso Surface (`#231a14`), `1px solid var(--line-soft)` perimeter, `2px solid var(--line-arch)` top crown, `rgba(235, 192, 114, 0.14)` internal row rules.

### Writing Excerpt
Inset pull-quote (`.excerpt`): `0 2px 2px 0` radius, `padding: 1.25rem 1.4rem`, Espresso Inset (`#2a1f18`), `2px solid var(--accent)` left border, Ivory serif copy (`max-width: 48ch`).

### Optional Scripted Welcome
Progressive-enhancement box (`.welcome`, `.welcome__next`): hidden via `[hidden]` until `welcome.js` binds; `max-width: 36rem`, `2px` radius, Espresso Surface, `3px solid var(--accent)` left border, Ivory serif status line, and `44px`-tall dark native button (`rgba(235, 192, 114, 0.56)` border) preserving keyboard focus.

### Portrait

Use only the approved rhyila.webp. Reveal zoom after the image loads. Escape restores the full figure.

## Do's and Don'ts

### Do:
- **Do** keep navigation visibly wrapped at all viewport widths without a JS-dependent hamburger menu.
- **Do** preserve `min-height: 44px` and the `3px solid #f7d996` (`outline-offset: 3px`) `:focus-visible` ring on all interactive controls.
- **Do** guard every motion and hover transform behind `@media (prefers-reduced-motion: reduce)`.
- **Do** respect `[hidden] { display: none !important; }` so the optional welcome never leaves an empty box when JS is off.
- **Do** use system serif and sans font stacks exclusively for zero-network first paint.

### Don't:
- **Don't** add `box-shadow` elevation, glassy blur, or neon gradients that break the flat warm-espresso theatre palette.
- **Don't** introduce remote fonts, CSS frameworks, or external icon libraries that violate the zero-build static root boundary.
- **Don't** exceed `64ch` line measures on body prose or break single-column readability on narrow portrait screens (including 200% zoom and 320px viewports).
- **Don't** use pure `#000000` backgrounds or `#ffffff` text in place of `#19120e` and `#f7efe2`.
