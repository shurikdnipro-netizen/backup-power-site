# Backup power affiliate site (Astro)

Static site built with Astro, deployed on Cloudflare Pages.

## Run locally
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # output in dist/

## Cloudflare Pages settings
- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION=22`

## Before launch
1. `src/site.config.mjs`: set `name`, `url` (real domain), `author`, `contactEmail`.
2. `src/data/affiliates.json`: paste each tracking link into `url` once approved by the network.
3. `src/pages/about.astro`: real author bio (only true facts).

## Writing articles
- Add Markdown files to `src/content/articles/` with front matter: `title`, `slug`, `meta_description`, `hub` (sizing | reviews | home-backup | prep), `order`, `last_checked`.
- `{{aff:product-id}}` becomes an affiliate link (ids in `src/data/affiliates.json`; an unknown id fails the build).
- Editorial boxes starting with `[YOUR ...]`, `[EMAIL CAPTURE]`, `[LEAD-GEN BOX]` are stripped from the built site, so drafts can keep notes.
- `[CALCULATOR EMBED]` places the size calculator.
