# Neon · Persistent host integration

This branch is an illustrated follow-up to [the static release](https://github.com/Rhyila/rhyila.github.io/issues/4). Use the root page as the working prototype. Read [the acceptance checks](v1-character.md), [product](../PRODUCT.md), [design](../DESIGN.md), [identity](character/rhyila-bio.md) and [art direction](character/art-direction.md).

## First pass

Run `python -m http.server 8000 --bind 127.0.0.1` at the repository root. Open http://127.0.0.1:8000/ and scroll to Contact. Rhyila stays visible throughout. Keep the host outside the scrolling introduction and preserve ordinary document scrolling. Check the folded layout on a phone, the zoom toggle, keyboard navigation and direct links. Repeat with scripts disabled.

The character and eight views are approved. Only the optimized WebP belongs in this public tree. The layout is a working baseline. Keep the full figure and original art intact during integration. Afterward, explore a closer presence and more expressive section transitions in a separate visual pass. Preserve reduced motion and avoid scroll locking.

## Before merging

Review [the welcome ticket](https://github.com/Rhyila/rhyila.github.io/issues/2) with Astra. This branch includes the prototype greeting. Keep one implementation and verify its keyboard cycle and fallback. Check screen reader announcements, real phone behavior and 200% browser zoom. Review the resulting page with the owner before publishing.
