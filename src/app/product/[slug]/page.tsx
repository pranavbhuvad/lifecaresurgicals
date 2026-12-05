import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Breadcrumb,
  type BreadcrumbItem,
} from "@/components/common/Breadcrumb/Breadcrumb";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { ProductDetails } from "@/components/products/ProductDetails/ProductDetails";
import { RelatedProducts } from "@/components/products/RelatedProducts/RelatedProducts";
import { catalogueService } from "@/features/catalogue/catalogue.service";
import { ROUTES } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { isPriceAvailable } from "@/lib/pricing";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProductJsonLd,
} from "@/lib/seo";
import { brandsService } from "@/services/brands.service";
import { categoriesService } from "@/services/categories.service";
import { productsService } from "@/services/products.service";
import styles from "./product.module.css";

function buildFactualProductDescription(
  name: string,
  brandName?: string,
  categoryName?: string,
  sku?: string
): string {
  const parts = [name];
  if (brandName) parts.push(`by ${brandName}`);
  if (sku) parts.push(`(SKU: ${sku})`);
  if (categoryName) parts.push(`in ${categoryName}`);
  return `${parts.join(" ")}. Available for retail and bulk enquiry from LifeCare Surgicals, Sadashiv Peth, Pune.`;
}

export async function generateStaticParams() {
  const products = await productsService.getAll();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await productsService.getBySlug(slug);

  if (!product) {
    return { title: "Product Not Found | LifeCare Surgicals" };
  }

  const [categories, brands] = await Promise.all([
    categoriesService.getAll(),
    brandsService.getAll(),
  ]);
  const category = categories.find((c) => c.id === product.categoryId);
  const brand = product.brandId
    ? brands.find((b) => b.id === product.brandId)
    : undefined;
  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0];

  const priceSuffix = isPriceAvailable(product.priceInPaise)
    ? ` — ${formatCurrencyFromPaise(product.priceInPaise)}`
    : "";
  const title =
    product.seoTitle ||
    `${product.name}${brand ? ` (${brand.name})` : ""}${priceSuffix} | LifeCare Surgicals`;

  const description =
    product.seoDescription ||
    product.shortDescription ||
    product.description ||
    buildFactualProductDescription(
      product.name,
      brand?.name,
      category?.name,
      product.sku
    );

  return buildPageMetadata({
    title,
    description,
    path: ROUTES.product(product.slug),
    image: primaryImage?.url || "/images/healthcare/homepage-hero.png",
    imageAlt: product.name,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await productsService.getBySlug(slug);

  if (!product) {
    notFound();
  }

  const [categories, brands, relatedProducts] = await Promise.all([
    categoriesService.getAll(),
    brandsService.getAll(),
    catalogueService.getRelatedProducts(product, 4),
  ]);

  const category = categories.find((c) => c.id === product.categoryId);
  const brandNamesById = Object.fromEntries(
    brands.map((brand) => [brand.id, brand.name])
  );
  const brandName = product.brandId
    ? brandNamesById[product.brandId]
    : undefined;

  const breadcrumbItems: BreadcrumbItem[] = [
    { label: "Home", href: ROUTES.home },
    { label: "Shop", href: ROUTES.shop },
  ];

  if (category) {
    breadcrumbItems.push({
      label: category.name,
      href: ROUTES.category(category.slug),
    });
  }

  breadcrumbItems.push({ label: product.name });

  const factualDescription =
    product.description ||
    product.shortDescription ||
    buildFactualProductDescription(
      product.name,
      brandName,
      category?.name,
      product.sku
    );

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <JsonLd
        data={buildProductJsonLd(product, brandName, factualDescription)}
      />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <ProductDetails
          product={product}
          brandName={brandName}
          categoryName={category?.name}
          categorySlug={category?.slug}
          fallbackDescription={factualDescription}
        />

        <RelatedProducts
          products={relatedProducts}
          brandNamesById={brandNamesById}
        />
      </div>
    </div>
  );
}
