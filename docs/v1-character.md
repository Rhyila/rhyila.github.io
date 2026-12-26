# Rhyila · Illustrated portfolio increment

Proposed follow-up to [the shipped page](https://github.com/Rhyila/rhyila.github.io/blob/main/docs/v1.md). The existing reading path works without an illustration. Introduce Rhyila as its host while retaining that property. Keep the historical release rules intact. This follow-up includes the approved web portrait only.

## Persistent host · required throughout

Rhyila stays in the same place from Home through Contact. Treat the entire document as one room. On wide screens she occupies the left side, facing a vertical reading column. On portrait phones keep her centred in a shallow upper stage and move the text underneath. The current 37% height capped at 23rem is a tuning choice. Preserve the full figure by default. Keep zoom independent of section changes. One continuous native page scroll handles wheel, touch, keyboard and anchor links. Never cover readable text with the portrait. Support deep links and Back without scroll locking or forced section snapping.

Acceptance check — at a fixed viewport compare the headpiece and feet at Home, About, Disciplines, Work, Contact and back. Neither should leave the screen or change position. Check halfway through long sections too. Turn JavaScript off and repeat. Confirm the navigation and stage leave each target visible. A failed portrait download must leave the text usable.

## Visitor stories

1. As a visitor, I want Rhyila to stay with me while I read so that every section feels like part of the same visit.

2. As a first-time visitor, I want to meet Rhyila and read her introduction together so that I understand whose work I’m exploring.
3. As a phone reader, I want to see the entire uniform and enlarge the portrait so that I can inspect her expression without losing the page.
4. As a curious visitor, I want to advance the greeting at my pace so that I can explore her voice or skip it.
5. As a keyboard user, I want predictable controls and focus so that I can use the portrait and greeting independently.
6. As a screen reader user, I want a useful portrait description and one polite update per line so that I can follow the introduction.
7. As a visitor with limited bandwidth, I want working navigation if the image fails so that I can still reach the writing and contact link.
8. As a reader without scripts, I want a complete page so that I can follow links without encountering inert buttons.
9. As a motion-sensitive visitor, I want a still composition so that I can read comfortably.
10. As a returning reader, I want stable section addresses so that bookmarks and Back still work.

## Decisions and checks

- Stories 1–3. Use only the approved right-facing Gate A image export. Keep the name, introduction and work link as HTML. Check the left-third composition at 1440×900, then centred full figure at 360×800 and 320 px wide. Verify 200% browser zoom separately. Preserve headpiece, hands and shoes by default. Zoom in place to the upper body through the hands. A second activation or Escape restores full figure. Keep the control visible and its accessible label current.
- Stories 4–6. Preserve the existing three-line welcome contract from docs/v1.md and [issue 2](https://github.com/Rhyila/rhyila.github.io/issues/2). Use one script owner. Verify one advance per Enter, Space or tap, wrap to the first line, reload reset and no automatic progression. Tab order follows the page. Confirm announcements with a screen reader. Zoom changes no dialogue state.
- Stories 7–10. Test the portrait and each deferred script blocked independently. On image error with portrait script available, collapse the figure and its control. Without scripts preserve descriptive alt text, ordinary links, every example and no exposed script buttons. Confirm reduced motion, visible focus, contrast and no horizontal scroll. Follow #home, #about, #disciplines, #work and #contact, then test return, reload and the public GitHub destination.
- Preserve native document navigation. No build, backend, stored state or dialogue requests. The page owns the portrait control independently of the greeting. Keep reference sheets outside the public tree.

## Deferred

No expression sheet, turnaround viewer, character rig, 05 transformation, scroll choreography, profile edits, custom domain changes or chatbot. Publication and release verification remain separate from this review.
