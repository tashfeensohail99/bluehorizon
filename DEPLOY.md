# Deploying Blue Horizon Glamping

This is a **static Astro site** — it builds to a `dist/` folder of plain HTML/CSS/JS
and can be hosted anywhere. No server or database required.

## Before you go live

1. **Set the real domain** in `astro.config.mjs` → `site:` (used for canonical URLs,
   the sitemap, and Open Graph). Update the same domain in `public/robots.txt`.
2. **Connect the forms** to a real email service (waitlist, partner, newsletter).
   They currently show a success state but don't send anywhere — see the `TODO`
   markers in `src/layouts/BaseLayout.astro` and `src/components/Footer.astro`.
   Use double opt-in to satisfy CASL.
3. **Swap concept imagery** for real photos where available (`src/assets/README.md`).
4. **Proofread** once more — especially the corrected services, pricing, and
   sustainability/claims language (see `WEBSITE-PLAN.md` §2–§3).

## Quick deploy (pick one)

### Netlify
1. Push this repo to GitHub/GitLab.
2. In Netlify → **Add new site → Import an existing project** → pick the repo.
3. Build settings auto-fill from `netlify.toml` (command `npm run build`, publish `dist`).
4. Deploy. Add your custom domain under **Domain settings**.

### Vercel
1. Push to GitHub/GitLab.
2. In Vercel → **Add New → Project** → import the repo. It auto-detects Astro
   (`vercel.json` is included).
3. Deploy, then add your domain under **Settings → Domains**.

### Cloudflare Pages
1. Push to GitHub/GitLab.
2. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command `npm run build`, output directory `dist`.
4. Deploy and attach your domain.

### Manual / any static host
```bash
npm install
npm run build      # outputs to dist/
```
Upload the contents of `dist/` to any static host (S3 + CloudFront, GitHub Pages, etc.).

## Custom domain & email

- Point your domain's DNS at the host (each provider gives exact records).
- Set up a professional inbox (e.g. Google Workspace) for `hello@bluehorizonglamping.ca`
  and update `src/data/site.ts` → `email` if it changes.

## Local preview of the production build

```bash
npm run build
npm run preview    # serves dist/ locally
```
