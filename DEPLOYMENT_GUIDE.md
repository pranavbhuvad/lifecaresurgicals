# Deployment Guide — Vercel & Netlify (LifeCare Surgicals)

This project is a **frontend-only Next.js 16 App Router** application using local JSON data and WhatsApp enquiry workflows. It is compatible with both **Vercel** and **Netlify** without custom hosting overrides.

---

## Required Environment Variables (Both Platforms)

Set these before deploying to production:

| Variable | Value | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://your-final-domain.com` | Canonical URLs, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt` |
| `NEXT_PUBLIC_SITE_NAME` | `LifeCare Surgicals` | Site title & metadata branding |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `918804138804` | WhatsApp order & rental enquiry target |

> **Important:** Do not leave `NEXT_PUBLIC_SITE_URL` as `http://localhost:3000` or `https://your-domain.com` in production.

---

## A. Deploying on Vercel

1. **Import GitHub Repository:** Log in to [Vercel](https://vercel.com), click **Add New → Project**, and import your repository.
2. **Configure Framework:** Vercel auto-detects **Next.js**. Keep defaults:
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`
3. **Set Environment Variables:** Under **Project Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`, and `NEXT_PUBLIC_WHATSAPP_NUMBER` for **Production**. (Preview deployments automatically receive `noindex` via `VERCEL_ENV === "preview"`.)
4. **Configure Custom Domain:** Go to **Project Settings → Domains**, add your custom domain, and update DNS records at your domain registrar.
5. **Verify Deployment:** Visit `/`, `/shop`, `/rentals`, `/sitemap.xml`, `/robots.txt`, and inspect page source to confirm canonical URLs use your custom domain.

---

## B. Deploying on Netlify

1. **Import GitHub Repository:** Log in to [Netlify](https://app.netlify.com), click **Add new site → Import an existing project**, and connect your repository.
2. **Configure Next.js Support:** Netlify automatically enables the **Next.js Runtime** (`@netlify/plugin-nextjs`).
3. **Set Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
4. **Configure Environment Variables:** Under **Site configuration → Environment variables**, add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_NAME`, and `NEXT_PUBLIC_WHATSAPP_NUMBER`. (Deploy previews automatically receive `noindex` via `CONTEXT === "deploy-preview"`.)
5. **Configure Custom Domain:** Go to **Domain management → Add a domain**, enter your custom domain, and configure DNS + HTTPS.
6. **Verify Deployment:** Test `/`, `/shop`, `/category/mobility-aids`, `/rentals`, `/sitemap.xml`, and `/robots.txt` on the live domain.
