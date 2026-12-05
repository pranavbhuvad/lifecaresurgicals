# SEO Audit Report — LifeCare Surgicals

## 1. Technical SEO Audit
- **Domain Configuration:** Centralized `SITE_URL` in `src/lib/constants.ts` driven by `NEXT_PUBLIC_SITE_URL`, with `metadataBase` in `src/app/layout.tsx` and `.env.example` updated.
- **Canonical URLs:** Every public route sets an explicit `alternates.canonical` via `buildPageMetadata` (`src/lib/seo.ts`).
- **Indexing Control:** `/cart`, `/checkout`, and `/wishlist` are marked `noindex, nofollow`. Preview environments (`VERCEL_ENV=preview`, `CONTEXT=deploy-preview`, `NEXT_PUBLIC_NOINDEX=true`) automatically output `noindex, nofollow`.
- **HTML & Semantics:** `lang="en"`, single `<h1>` per page, logical `<h2>`/`<h3>` hierarchy, and semantic `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>` landmarks.

## 2. On-Page & Local SEO Audit (Pune)
- Consistent NAP across `AnnouncementBar`, `Footer`, Homepage Contact section, `/about`, `/contact`, and JSON-LD:
  - **Name:** LifeCare Surgicals
  - **Address:** Opposite Visawa Maruti Mandir, 46, Near Poona Hospital, Sadashiv Peth, Pune, Maharashtra 411030, India
  - **Phone / WhatsApp:** `+91 88041 38804` / `+918804138804`
- No fabricated opening hours, certifications, or neighborhood doorway pages.

## 3. Product & Rental SEO Audit
- **446 Products:** Each `/product/[slug]` page generates unique title, factual description (from real name, brand, SKU, category), Open Graph image, `BreadcrumbList` JSON-LD, and `Product` JSON-LD (`Offer` in `INR` only when `priceInPaise !== null`; unpriced items omit `Offer` and never emit `0`).
- **10 Categories:** Unique SEO titles, meta descriptions, category-specific intros, and internal links to related categories via `src/lib/category-seo.ts`.
- **Rentals:** `/rentals` and `/rentals/[slug]` include `Service` JSON-LD when `rentalEnabled === true`. Zero products are artificially marked rentable.

## 4. Structured Data Audit (JSON-LD)
- `Organization` & `WebSite` in `src/app/layout.tsx`
- `MedicalBusiness` on `/` (`src/app/page.tsx`)
- `BreadcrumbList` on `/shop`, `/category/[slug]`, `/product/[slug]`, `/rentals`, `/rentals/[slug]`, `/about`, `/contact`, `/services`, `/hospitals`, `/faq`
- `Product` on `/product/[slug]`
- `Service` on `/rentals/[slug]`
- `FAQPage` on `/faq`

## 5. Sitemap & Robots Audit
- `/sitemap.xml` includes only canonical indexable routes (`/`, `/shop`, `/rentals`, `/about`, `/services`, `/hospitals`, `/contact`, `/faq`, 10 categories, 446 products, enabled rentals) and excludes `/cart`, `/checkout`, `/wishlist`.
- `/robots.txt` allows `/` and disallows `/cart`, `/checkout`, `/wishlist`, `/api/`, pointing to `${SITE_URL}/sitemap.xml`.

## 6. Performance & Accessibility Audit
- CSS Modules + system font stack (zero Tailwind runtime/Google Fonts network blocking).
- Responsive grid layouts verified at `1440px`, `768px`, and `390px` with zero horizontal overflow.
- Accessible labels, `aria-label`, `aria-expanded`, `role="alert"`, and `role="status"` across search, filters, cart, and checkout.

## 7. Page-Level SEO Inventory

| Route | Indexable | Canonical | JSON-LD | Notes |
| --- | --- | --- | --- | --- |
| `/` | Yes | Yes | `Organization`, `WebSite`, `MedicalBusiness` | Complete |
| `/shop` | Yes | Yes | `BreadcrumbList` | 446 products, paginated 24/page |
| `/category/[slug]` (×10) | Yes | Yes | `BreadcrumbList` | Unique intro & related categories |
| `/product/[slug]` (×446) | Yes | Yes | `BreadcrumbList`, `Product` | Factual specs/descriptions; needs rich manufacturer copy if desired |
| `/rentals` | Yes | Yes | `BreadcrumbList` | Empty state until rental items configured |
| `/rentals/[slug]` | Yes (when enabled) | Yes | `BreadcrumbList`, `Service` | Needs business rental rates/terms |
| `/about` | Yes | Yes | `BreadcrumbList` | Complete |
| `/contact` | Yes | Yes | `BreadcrumbList` | Complete |
| `/services` | Yes | Yes | `BreadcrumbList` | Complete |
| `/hospitals` | Yes | Yes | `BreadcrumbList` | Complete |
| `/faq` | Yes | Yes | `BreadcrumbList`, `FAQPage` | Complete |
| `/cart` | `noindex` | Yes | — | Excluded from sitemap |
| `/checkout` | `noindex` | Yes | — | Excluded from sitemap |
| `/wishlist` | `noindex` | Yes | — | Excluded from sitemap |

## 8. Deployment Readiness & Manual Tasks
- Ready for **Vercel** or **Netlify** deployment (`npm run build` / `.next`).
- **Remaining Manual Tasks:** Set `NEXT_PUBLIC_SITE_URL` to your custom domain, verify domain in Google Search Console, submit `sitemap.xml`, and verify Google Business Profile.
