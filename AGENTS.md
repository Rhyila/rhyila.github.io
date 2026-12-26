# Working on this portfolio

Read [the release contract](docs/v1.md) and your ticket first. The goal is a usable public page within three hours. Keep each change independently previewable.

- Neon owns index.html, site.css, assets and publication checks. Astra owns welcome.js and its browser tests. Use separate branches from current main. Leave setup files alone unless your ticket needs them.
- The only shared boundary is the welcome markup in the spec. Neon supplies it. Astra can test against a disposable local page before integration. Coordinate changes through the ticket.
- Keep the public tree safe to serve. Never commit credentials, unpublished artwork, private project names or links, personal contact details from account settings, or session transcripts.
- No character design, rigging, new portraits, mock silhouettes or costume decisions in this release. The page must look finished without an illustration.
- Before merging, rebase or merge current main, inspect the diff and test the resulting page. Never force-push main. Record commit, preview, checks and remaining issues on the ticket. Only claim a deployment after loading the public URL.
