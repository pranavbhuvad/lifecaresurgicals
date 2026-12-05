import { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { ROUTES } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { brandsService } from "@/services/brands.service";
import { categoriesService } from "@/services/categories.service";
import { productsService } from "@/services/products.service";
import { ShopCatalogue } from "./ShopCatalogue";
import styles from "./shop.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Shop Surgical & Medical Supplies in Pune | LifeCare Surgicals",
  description:
    "Browse 446 surgical, orthopedic, mobility, adult hygiene, and diagnostic medical products from 13 trusted brands at LifeCare Surgicals, Pune.",
  path: ROUTES.shop,
  image: "/images/healthcare/homepage-hero.png",
  imageAlt: "LifeCare Surgicals Product Catalogue",
});

export default async function ShopPage() {
  const [products, categories, brands] = await Promise.all([
    productsService.getAll(),
    categoriesService.getAll(),
    brandsService.getAll(),
  ]);

  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "Shop" },
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <header className={styles.header}>
          <span className={styles.eyebrow}>Product Catalogue</span>
          <h1 className={styles.title}>Explore Our Healthcare Products</h1>
          <p className={styles.description}>
            Browse our range of surgical, orthopedic, mobility, and patient-care
            supplies for home care, clinics, and hospitals in Pune.
          </p>
        </header>

        <Suspense fallback={<p>Loading catalogue...</p>}>
          <ShopCatalogue
            products={products}
            categories={categories}
            brands={brands}
          />
        </Suspense>
      </div>
    </div>
  );
}
