import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { ShopCatalogue } from "@/app/shop/ShopCatalogue";
import { CATEGORY_SEO_MAP } from "@/lib/category-seo";
import { assetUrl, ROUTES } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { brandsService } from "@/services/brands.service";
import { categoriesService } from "@/services/categories.service";
import { productsService } from "@/services/products.service";
import styles from "./category.module.css";

export async function generateStaticParams() {
  const categories = await categoriesService.getAll();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await categoriesService.getBySlug(slug);

  if (!category) {
    return { title: "Category Not Found | LifeCare Surgicals" };
  }

  const seoInfo = CATEGORY_SEO_MAP[category.slug];

  return buildPageMetadata({
    title: seoInfo?.seoTitle ?? `${category.name} in Pune | LifeCare Surgicals`,
    description: seoInfo?.seoDescription ?? category.description,
    path: ROUTES.category(category.slug),
    image: category.imageUrl || "/images/healthcare/homepage-hero.png",
    imageAlt: `${category.name} — LifeCare Surgicals Pune`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await categoriesService.getBySlug(slug);

  if (!category) {
    notFound();
  }

  const [products, categories, brands] = await Promise.all([
    productsService.getByCategoryId(category.id),
    categoriesService.getAll(),
    brandsService.getAll(),
  ]);

  const seoInfo = CATEGORY_SEO_MAP[category.slug];
  const relatedCategories = seoInfo
    ? categories.filter((c) => seoInfo.relatedSlugs.includes(c.slug))
    : categories.filter((c) => c.slug !== category.slug).slice(0, 3);

  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "Shop", href: ROUTES.shop },
    { label: category.name },
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <section className={styles.heroBanner}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>Product Category</span>
            <h1 className={styles.title}>{category.name}</h1>
            <p className={styles.description}>
              {seoInfo?.intro ?? category.description}
            </p>
          </div>

          {category.imageUrl ? (
            <div className={styles.heroImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(category.imageUrl)}
                alt={category.name}
                className={styles.heroImage}
              />
            </div>
          ) : null}
        </section>

        <Suspense fallback={<p>Loading category products...</p>}>
          <ShopCatalogue
            products={products}
            categories={categories}
            brands={brands}
            lockedCategorySlug={category.slug}
          />
        </Suspense>

        {relatedCategories.length > 0 ? (
          <section
            className={styles.relatedCategories}
            aria-label="Related categories"
          >
            <h2 className={styles.relatedHeading}>Related Healthcare Categories</h2>
            <div className={styles.relatedLinks}>
              {relatedCategories.map((rel) => (
                <Link
                  key={rel.id}
                  href={ROUTES.category(rel.slug)}
                  className={styles.relatedLink}
                >
                  {rel.name}
                </Link>
              ))}
              <Link href={ROUTES.shop} className={styles.relatedLink}>
                All Products
              </Link>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
