# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Visitors arriving from GitHub—prospective collaborators, engineers, and readers—who want to understand what Rhyila builds and writes, inspect concrete work from each discipline, and find a reliable public link to follow her work.
- **Usage conditions:** Slow mobile connections, narrow viewports (down to 320 CSS pixels), 200% desktop zoom, JavaScript disabled or blocked, keyboard-only and screen-reader navigation, and `prefers-reduced-motion`.

## Product Purpose

Deliver Rhyila's personal portfolio and creative home as a single English page at `https://rhyila.github.io/`. Success means a first-time visitor can read her identity, three disciplines (systems architecture, requirements engineering, creative writing), concrete work examples, and public GitHub link on the first paint—with optional scripted voice layered on without ever breaking the static document.

## Persistent host

People arriving from GitHub should be able to name the three disciplines, inspect an example and find the author’s public profile. Rhyila Bio is the host and professional pen name. She remains visible as the reader scrolls from the introduction through contact. Her first-person welcome is optional. Reading, deep links and contact work without scripting. The first page is English. Its writing sample stays inline. Never imply that the author is online or that the greeting takes free text.

## Positioning

A progressive-enhancement-first static portfolio where the page itself acts as a verifiable systems and requirements artifact: visitors can disable JavaScript and test the failure boundary directly, paired inline with original micro-fiction ("The second cup") rather than generic portfolio filler.

## Operating Context

- **Hosting & deployment:** Served directly from the `main` branch root of `Rhyila/rhyila.github.io` via GitHub Pages with HTTPS enforced.
- **Local preview:** `python -m http.server 8000` at the repository root—zero install or build step.
- **Engineering workflow:** Tracked via GitHub Issues and Pull Requests on `Rhyila/rhyila.github.io`, worked across Antigravity and Codex agents using `docs/v1.md` and `AGENTS.md`.

## Capabilities and Constraints

- **Static root delivery:** Serve plain root `index.html` and `site.css` directly. No framework, package install, build pipeline, persistence, database, remote fonts, analytics, or network requests for dialogue.
- **Stable section anchors:** Preserve the five anchor destinations in document order: `#home`, `#about`, `#disciplines`, `#work`, and `#contact`.
- **Optional welcome contract:** Root HTML includes an initially hidden `[data-welcome]` container with `[data-line][role="status"]` and a native `<button type="button" data-next>`. An optional deferred `welcome.js` reveals it only after binding cleanly, cycles three scripted lines on click/Enter/Space without moving focus or auto-advancing, and leaves no inert control when absent or when JS is disabled.
- **Public-tree safety:** Never commit credentials, unpublished artwork, private project names or links, personal contact details from account settings, or session transcripts.
- **Out of scope for v1 (open / future evolution):** Character design/animation, scroll choreography, custom domain, Thai translation, chatbot input, authentication, CMS, and contact forms.

## Brand Commitments

- **Name:** Rhyila.
- **Voice:** Restrained, precise, and literary—short sentences that let structure hold quietly without getting in the reader's way.
- **Link honesty:** Link directly to public GitHub source (`https://github.com/Rhyila/rhyila.github.io`) and author profile (`https://github.com/pongtaewin`). Never publish dummy links, invented outcomes, or imply GitHub offers direct messaging.

## Evidence on Hand

- Live v1 static portfolio implementation: `index.html` and `site.css`.
- Release specification: `docs/v1.md`.
- Inline original writing sample: *"The second cup"* (embedded directly in `#work`).
- Public GitHub source and profile links.
- **Absences not to fabricate:** No third-party testimonials, client logos, traffic/performance benchmarks, or unpublished project case studies.

## Product Principles

1. **Draw safe failure boundaries:** Every optional enhancement (such as the scripted welcome) must fail closed so the static HTML document stays complete and usable with zero broken controls.
2. **Make requirements testable by the visitor:** Express claims as concrete behaviors a reader can verify directly in the browser rather than vague marketing copy.
3. **Show craft through restraint:** Keep structure quiet, copy sharp, and examples self-contained rather than padding with decorative filler or external dependencies.
4. **Keep the public tree safe and simple:** Zero build friction, zero hidden secrets, and independently previewable changes on branches before merging to `main`.

## Accessibility & Inclusion

- Semantic single-document structure with `lang="en"`, skip link to `#main`, one `<main>` landmark, ordered headings (`h1`–`h3`), and native anchors/buttons.
- Contrast of at least 4.5:1 for normal text and 3:1 for large text.
- Clear `:focus-visible` indicator across all interactive controls, minimum 44px touch targets on primary actions, and keyboard focus preserved on the welcome button across activations with a single polite `role="status"` update per press.
- Full readability at 360×800, 320px narrow viewports, 1440×900, and 200% desktop zoom without horizontal overflow or clipped text.
- All motion optional and disabled under `prefers-reduced-motion: reduce`.
