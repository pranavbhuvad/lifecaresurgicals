# Google Search Console Setup Guide — LifeCare Surgicals

Follow these steps after deploying your website and connecting your custom domain:

1. **Add Property:** Open [Google Search Console](https://search.google.com/search-console) and add your final custom domain as a **Domain** property (recommended) or **URL prefix** property.
2. **Verify Ownership via DNS:** Copy the TXT record provided by Google Search Console and add it to your domain registrar's DNS settings. Click **Verify** once DNS propagates.
3. **Submit XML Sitemap:** In Search Console, go to **Sitemaps**, enter `sitemap.xml`, and click **Submit** (`https://your-domain.com/sitemap.xml`).
4. **Inspect Important URLs:** Use the **URL Inspection** bar to test `/`, `/shop`, `/rentals`, `/about`, `/contact`, and key `/category/*` URLs.
5. **Request Indexing:** For priority pages (`/`, `/shop`, `/category/mobility-aids`, `/category/orthopedic-supports`, `/rentals`), click **Request Indexing** after confirming live canonical URLs.
6. **Monitor Indexing Status:** Check **Indexing → Pages** weekly to ensure indexable pages are indexed and `/cart`, `/checkout`, `/wishlist` remain excluded as intended.
7. **Monitor Search Impressions:** Review **Performance → Search results** to track which queries bring impressions in Pune.
8. **Monitor Clicks & CTR:** Identify high-impression, low-click pages and refine page titles or meta descriptions if needed.
9. **Monitor Average Position:** Track ranking progress for local queries such as *surgical products in Pune* and *orthopedic supports in Pune*.
10. **Check Usability & Issues:** Review **Core Web Vitals**, **Mobile Usability**, and **HTTPS** reports to catch any crawl or rendering issues early.
