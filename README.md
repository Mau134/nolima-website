# Nolima Tech Consultants website

The website for [nolimatechconsultant.com](https://nolimatechconsultant.com), built with React + Vite.

## Working on it

```powershell
npm install      # once, to download the tools
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```

## Where things are

- `src/data/products.js`: **all product text** (names, features, icons). Edit here to change a product.
- `src/pages/`: Home, Products, a page per product, Contact, Not found
- `src/components/`: header, footer, cards, call-to-action band
- `src/styles.css`: all styling (mobile layouts at the bottom)
- `public/images/`: screenshots
- `public/_headers`: security headers (Content-Security-Policy, HSTS and others)

## Branches

- `dev`: work in progress. Cloudflare builds a preview link for it.
- `main`: the live site. Merge `dev` into `main` (pull request on GitHub) to publish.

## Hosting (Cloudflare Workers)

- Build command: *(empty is fine)*: `npm install` runs `postinstall`, which builds `dist/`
- Deploy command (production, `main`): `npx wrangler deploy`
- Deploy command (non-production branches): `npx wrangler versions upload`

`wrangler.jsonc` serves the `dist` folder as a single-page app.

## Security

- Strict Content-Security-Policy: only this site's own scripts, styles, fonts and images can load. Fonts are self-hosted, with no third-party requests.
- HSTS, no framing (clickjacking protection), nosniff, a strict referrer policy and a locked-down Permissions-Policy.
- No backend and no stored data: the contact form opens the visitor's own email app.
- No source maps in production. Run `npm audit` before releases.
