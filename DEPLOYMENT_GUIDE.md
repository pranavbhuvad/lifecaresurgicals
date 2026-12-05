# Deployment Guide — GitHub Pages (LifeCare Surgicals)

This project is a **frontend-only Next.js 16 App Router** static-export application (`output: "export"`) using local JSON catalogue data and WhatsApp ordering workflows.

- **Target GitHub Repository:** `https://github.com/pranavbhuvad/lifecaresurgicals`
- **Target Live URL:** `https://pranavbhuvad.github.io/lifecaresurgicals/`

---

## 1. Environment Variables

| Variable | GitHub Pages Production Value | Local / Root-Domain Value | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | `/lifecaresurgicals` | *(unset or empty)* | Next.js `basePath` and `assetUrl()` prefix for subpath hosting |
| `NEXT_PUBLIC_SITE_URL` | `https://pranavbhuvad.github.io/lifecaresurgicals` | `http://localhost:3000` (or custom domain) | Canonical URLs, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt` |
| `NEXT_PUBLIC_SITE_NAME` | `LifeCare Surgicals` | `LifeCare Surgicals` | Metadata & brand title |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `918804138804` | `918804138804` | WhatsApp order & rental enquiry number |

> **Note:** When `NEXT_PUBLIC_BASE_PATH` is unset during `npm run dev`, the site runs at `http://localhost:3000/`. When building for GitHub Pages, `NEXT_PUBLIC_BASE_PATH=/lifecaresurgicals` is applied automatically in `.github/workflows/deploy.yml`.

---

## 2. How GitHub Pages Static Export Works

1. `next.config.ts` enables:
   - `output: "export"` (generates static HTML/CSS/JS in `./out`)
   - `trailingSlash: true` (generates `.../index.html` per route for reliable static routing and page refreshes)
   - `images: { unoptimized: true }`
   - Environment-driven `basePath` via `NEXT_PUBLIC_BASE_PATH`
2. `public/.nojekyll` prevents GitHub Pages from ignoring `_next/` static asset folders.
3. Dynamic routes pre-render at build time via `generateStaticParams()`:
   - `/product/[slug]` (all 446 products)
   - `/rentals/[slug]` (all rental-enabled products)
   - `/category/[slug]` (all 10 categories)
4. All images, logos, watermarks, banners, and CSS background images use `assetUrl()` from `src/lib/constants.ts`.

---

## 3. GitHub Pages Setup & Publishing Steps

1. **Commit and push** your changes to the `main` branch on `https://github.com/pranavbhuvad/lifecaresurgicals`.
2. Open the repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions** (not "Deploy from a branch").
4. Push to `main` (or run **Actions → Deploy LifeCare Surgicals to GitHub Pages → Run workflow**).
5. Wait for the `build` and `deploy` jobs in `.github/workflows/deploy.yml` to succeed.
6. Visit `https://pranavbhuvad.github.io/lifecaresurgicals/` and verify:
   - Homepage, images, logo, watermark, and bulk banner background
   - `/lifecaresurgicals/shop/`, `/lifecaresurgicals/rentals/`, `/lifecaresurgicals/category/mobility-aids/`
   - Product pages, cart, wishlist, checkout, and WhatsApp enquiry links
   - `/lifecaresurgicals/sitemap.xml` and `/lifecaresurgicals/robots.txt`

---

## 4. Local Verification of the GitHub Pages Build

To build and test the exact GitHub Pages export locally on Windows PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/lifecaresurgicals"
$env:NEXT_PUBLIC_SITE_URL="https://pranavbhuvad.github.io/lifecaresurgicals"
$env:NEXT_PUBLIC_SITE_NAME="LifeCare Surgicals"
$env:NEXT_PUBLIC_WHATSAPP_NUMBER="918804138804"
npm run build
```

Then serve `./out` under the `/lifecaresurgicals` subpath to test all assets, routes, and refreshes locally before pushing.
