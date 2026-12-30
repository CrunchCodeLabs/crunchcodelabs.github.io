# CrunchCode Labs website — Development context

_Exported from the "Dev" Claude Code session. Keep this file current (see CLAUDE.md)._

## What it is
Studio website for **CrunchCode Labs**, the brand under which the user publishes mobile apps. Each app gets its own page (icon, mockup screenshot rail, description, store link, privacy policy, terms). Built to scale: adding an app = content entry + assets + legal docs.

- Live: **https://www.crunchcodelabs.dev** (custom domain; A records → GitHub Pages, Enforce HTTPS on). Formerly `crunchcodelabs.github.io`
- Repo: `git@github.com:CrunchCodeLabs/crunchcodelabs.github.io.git` (org root site, so no base path), branch `main`; pushing to `main` deploys via `.github/workflows/deploy.yml`
- Spec/plan: `docs/superpowers/specs/2026-09-11-crunchcode-labs-website-design.md`, `docs/superpowers/plans/2026-09-11-crunchcode-labs-website.md`

## Stack
Astro 7.3 (static, essentially zero client JS) · content collections (`src/content.config.ts`, `glob` loader, Zod schema that fails the build; import `z` from `zod`) · astro:assets `<Image>` (images in `src/assets/`, lazy `import.meta.glob` via `resolveImage()`) · Vitest 5 (alias shim for `astro:content`) · TypeScript strict · `@astrojs/check` · `@astrojs/sitemap` · Noto Sans Sinhala (only fetched where `:lang(si)` renders).

## Layout
- `src/content/apps/*.md` — one entry per app (slug, name, status Live/Coming soon, version, packageId, store link, accent colours, screenshots, features)
- `src/content/legal/` — generated legal markdown (do not hand-edit; see below)
- `src/components/` AppCard, ScreenshotRail, StoreBadges, StatusChip, FeatureGrid, LegalCards, SiteHeader/Footer, Wordmark
- `src/layouts/` BaseLayout (injects `--app-accent`, `--app-accent-deep`, `--app-on-deep`), LegalLayout
- `src/lib/` apps.ts, contrast.ts (`onColor()` WCAG helper), images.ts
- `scripts/import-assets.mjs` — copies listing resources from each app repo into `src/assets/apps/<slug>`; re-encodes .jfif/.jpeg → PNG with sharp; empties target dirs first
- `scripts/migrate-legal.mjs` — turndown + GFM tables; strips header/footer/buttons/img/first h1
- `scripts/verify-build.mjs` — build checks + prunes orphaned image originals from `dist`
- `public/` — `app-ads.txt` (AdMob `pub-2801565055880857` + Facebook lines), `.nojekyll`, Search Console token, CNAME

## Rules / decisions
- **Each app repo owns its legal documents.** The site only copies them: edit the policy in the app repo, then re-run `node scripts/migrate-legal.mjs`. Never hand-edit `src/content/legal/`.
- Hero text always sits on `accentDeep`, never the flat accent (contrast ≥ 4.5:1)
- App with no screenshots falls back to its feature graphic; app with no store link shows a non-link "Coming soon to Google Play"
- Buy Me a Coffee: floating widget on homepage only (`is:inline` script), official BMC button inline on `/support`; legal pages carry no third-party code
- GitHub Pages source must be "GitHub Actions" (a "Deploy from branch" Jekyll build fails on `.astro` files and would strip `_astro/`)

## Apps on the site
| Slug | App | Status |
|---|---|---|
| my-book-trail | My Book Trail (`com.crunchcodelabs.mybooktrail`) — canopy screenshot set | Live |
| al-pure-mathematics | A/L Pure Mathematics / A/L ශුද්ධ ගණිතය (`com.crunchcode.alpuremathematics`), 2.4 mockups | Live |
| meritly | Meritly — no ads/commercialisation ("my good merit for the world") | Live |
| payday-mate | PayDay Mate (`com.crunchcodelabs.paydaymate`) | Live |
| vanready | VanReady (`com.crunchcodelabs.vanready`) | Live |
| brush-and-bill | Brush & Bill (AdMob + Pro subscription covered in legal) | Coming soon |
| dronelog | DroneLog (ads + DroneLog Pro) | Live |
| spool-and-sell | Spool & Sell (`com.crunchcodelabs.spoolandsell`), no ads, one-time Pro on Android | Coming soon |
| ownerbook | OwnerBook (`com.crunchcodelabs.ownerbook`), free, no ads | Coming soon |

## Develop
```powershell
npm install
npm run dev        # http://localhost:4321
npm test
npm run build      # astro build + verify-build
node scripts/import-assets.mjs
node scripts/migrate-legal.mjs
```

## Status
- Uncommitted: brush-and-bill legal markdown changes, `crucnhcodelabs_logo_fb.png`
- Import scripts must point at current app folders (CarvanMate → VanReady move once broke them)
