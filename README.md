# LifeCare Surgicals

E-commerce and medical supply enquiry platform built with Next.js (App Router), React, TypeScript, and CSS Modules.

## Technology Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **UI & Styling:** React, Normal CSS, CSS Modules (no Tailwind CSS, Bootstrap, or Material UI)
- **State Management:** Zustand (cart and wishlist)
- **Data Fetching & HTTP:** TanStack Query, Axios
- **Forms & Validation:** React Hook Form, Zod
- **Icons:** Lucide React

## Architecture Overview

```text
lifecare-surgicals/
├── public/               # Static images (branding, banners, categories, products, reviews, healthcare) & icons
├── reference/            # Design reference screenshots
├── source-data/          # Source catalogue spreadsheets
└── src/
    ├── app/              # Next.js App Router pages, global styles, error/loading states, and API routes
    ├── components/       # Modular UI components grouped by domain, each with ComponentName.tsx + .module.css
    ├── features/         # Domain logic (catalogue filtering, cart calculations, wishlist resolution, WhatsApp ordering)
    ├── stores/           # Zustand global state stores (cart, wishlist)
    ├── services/         # Data access & API service layer (local JSON initially, NestJS-ready)
    ├── data/             # Initial local JSON datasets (products, categories, brands, reviews)
    ├── types/            # Strongly typed TypeScript domain interfaces
    ├── hooks/            # Reusable client React hooks
    ├── lib/              # Axios client, constants, INR paise pricing utilities, currency formatting
    └── styles/           # Global design tokens (variables.css), typography, animations, and responsive rules
```

## Pricing & Security Conventions

- All monetary values are stored and calculated as **integer INR paise** (`priceInPaise`, `mrpInPaise`, `unitPriceInPaise`).
- Unavailable product prices are represented as `null` and formatted as `"Price on Request"`.
- Internal purchase or supplier cost prices are never included in frontend types, JSON data, or public responses.

## Future Backend Compatibility

The `src/types`, `src/services`, and `src/lib/axios.ts` layers are structured to integrate cleanly with a future **NestJS + PostgreSQL + Prisma** backend covering:

- Authentication & Admin Dashboard
- Product, Category, Brand, Price, and Inventory Management
- Customer Management, Order Enquiries, and Hospital Bulk Orders

## Getting Started

```bash
npm run dev     # Start development server
npm run lint    # Run ESLint checks
npm run build   # Create production build
```
