# QA Test Report — LifeCare Surgicals

## 1. Routes Tested (All HTTP 200)
- `/` (Homepage)
- `/shop` (446-product catalogue)
- All 10 Category pages: `/category/mobility-aids` (57), `/category/orthopedic-supports` (69), `/category/adult-hygiene` (34), `/category/medical-equipment` (36), `/category/knee-supports` (65), `/category/back-support-belts` (40), `/category/cervical-collars` (9), `/category/wrist-supports` (49), `/category/ankle-supports` (67), `/category/surgical-accessories` (20)
- Product Detail pages: priced (`SACRO LUMBAR BELT WITH DOUBLE STRAPPING (M)`), unpriced (`BFIT TAPE DIAPERS (M)`), and invalid slug (`/product/invalid-slug-123` -> `"Page Not Found"` UI)
- Rentals: `/rentals` (empty state when `0` rental items configured) & `/rentals/non-existent` (`"Page Not Found"` UI)
- Customer pages: `/about`, `/contact`, `/services`, `/hospitals`, `/wishlist`, `/faq`
- Transactional pages: `/cart`, `/checkout`
- SEO endpoints: `/sitemap.xml` (464 canonical URLs, transactional routes excluded), `/robots.txt`

## 2. Product Data Validation (`src/data/`)
- **Products:** `446` (`424` priced in integer INR paise, `22` unpriced `priceInPaise: null`, `8` featured, `0` `rentalEnabled: true`)
- **Brands:** `13`
- **Categories:** `10`
- **Integrity Checks:** `0` duplicate IDs, `0` duplicate slugs, `0` missing names, `0` invalid category/brand references, `0` missing image files on disk, `0` invalid prices, `0` internal buying rates exposed.

## 3. Feature & E2E Test Results
- **Shop Search, Filters & Pagination:** Verified search by name, brand (`omron`), SKU (`0101`), case-insensitive (`OMRON`), invalid search (`Reset Search`), category/brand/price filters, all 5 sort options, `Clear All Filters`, `Load More Products` (`24` -> `48` with 0 duplicates), and header search (`/shop?search=tynor`).
- **Cart & Mixed Cart (`/cart`):** Verified priced-only, unpriced-only (`Enquire for Price` / `Price on Request`), and mixed cart separation, duplicate item aggregation, `+`/`-` quantity controls, `page.reload()` persistence, `Clear Cart` -> `Cancel`, and `Clear Cart` -> `Confirm Clear`.
- **Checkout & WhatsApp (`/checkout`):** Verified empty/invalid phone/PIN/email validation errors, `Back to Cart` draft persistence, `Review Order`, `Copy Message` (`"Copied"`), and `Confirm and Continue to WhatsApp` (`+918804138804` URL-encoded payload, cart kept intact, neutral status banner shown).
- **Rentals (`/rentals`):** Verified `0` products falsely marked rentable, clean empty state, and WhatsApp rental enquiry CTA.
- **Wishlist (`/wishlist`):** Verified add/remove, header count update, and reload persistence.
- **Logo & Watermark:** Verified `public/images/branding/lifecare-logo.png` in Header, Footer, and `BrandWatermark` (behind content, `pointer-events: none`, zero click interference).
- **SEO & Accessibility:** Verified unique titles, canonical URLs, `noindex` on `/cart`, `/checkout`, `/wishlist`, valid JSON-LD (`Organization`, `WebSite`, `MedicalBusiness`, `BreadcrumbList`, `Product`, `FAQPage`), semantic landmarks, keyboard/escape dropdown support, and accessible labels.
- **Responsive Viewports:** Verified Desktop (`1440×900`), Laptop (`1366×768`), Tablet (`768×1024`), Mobile (`390×844`), and Small Mobile (`360×800`) with zero horizontal overflow.
- **Performance:** `next build` compiled in under 1s with 30 static/dynamic routes, CSS Modules, system fonts, lazy-loaded images, and 24-item pagination on `/shop`.

## 4. Bugs Discovered & Fixed

| Severity | Issue | Fix Applied | Re-Test Status |
| --- | --- | --- | --- |
| **Medium** | `/checkout` Final Order Review `Confirm and Continue to WhatsApp` button overflowed `360×800` viewport | Updated `Button.module.css` and `WhatsAppCheckout.module.css` for small-mobile wrapping and stacked actions | **Fixed & Verified** |
| **Medium** | Clicking desktop `Categories` button while hovered immediately closed the mega-menu | Separated `hoverOpen` and `clickOpen` states in `Navigation.tsx` | **Fixed & Verified** |
| **Low** | `/shop` `Price: High to Low` select text wrapped outside pill at `360×800` | Adjusted `.sortSelect` line-height/font-size and `.toolbarRight` wrapping in `ShopCatalogue.module.css` | **Fixed & Verified** |
| **Low** | Search input placeholder clipped mid-word on `360×800` / `390×844` | Shortened default placeholder in `ProductSearch.tsx` to `"Search products, brands, SKU..."` | **Fixed & Verified** |
| **Low** | Floating WhatsApp FAB overlapped footer disclaimer at `360×800` | Added mobile bottom padding to `.bottomInner` in `Footer.module.css` | **Fixed & Verified** |

## 5. Remaining Known Limitations
- Next.js 16 `cacheComponents: true` streams dynamic routes with HTTP 200 when `notFound()` renders inside dynamic boundaries (such as `/product/invalid-slug-123` and `/rentals/non-existent`); the `"Page Not Found"` UI renders cleanly.
- Frontend-only architecture (no backend database or payment gateway); `rentalEnabled` is unset until business rental rates/terms are provided.
- `npm run lint` reports 0 errors and 1 pre-existing `react-hooks/incompatible-library` warning on React Hook Form's `watch()` in `CheckoutForm.tsx`.
