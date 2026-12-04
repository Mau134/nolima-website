# Nolima Tech Consultants website

The website for [nolimatechconsultant.com](https://nolimatechconsultant.com).

A plain static site (HTML + CSS), with no build step.

- `index.html`: the page
- `styles.css`: the styling
- `images/`: product screenshots
- `favicon.svg`: the logo / browser tab icon

## Hosting (Cloudflare Workers)

Deployed as a Cloudflare Worker serving static files (see `wrangler.jsonc`):

- Build command: *(empty)*
- Deploy command: `npx wrangler deploy`
- Root directory: `/`

`.assetsignore` keeps repo-only files (README, config) off the live site.

Every push to `main` updates the live site.
