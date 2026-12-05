import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { ROUTES } from "@/lib/constants";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildRentalServiceJsonLd,
} from "@/lib/seo";
import { brandsService } from "@/services/brands.service";
import { productsService } from "@/services/products.service";
import { RentalDetails } from "./RentalDetails";
import styles from "./rentalDetail.module.css";

export async function generateStaticParams() {
  const products = await productsService.getRentalProducts();
  if (products.length === 0) {
    // Next.js output: "export" requires at least one static param; this renders notFound() without inventing rental data.
    return [{ slug: "unavailable" }];
  }
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await productsService.getBySlug(slug);

  if (!product || product.rentalEnabled !== true) {
    return { title: "Rental Equipment Not Found | LifeCare Surgicals" };
  }

  return buildPageMetadata({
    title: `${product.name} on Rent in Pune | LifeCare Surgicals`,
    description: `Enquire about renting ${product.name} in Pune from LifeCare Surgicals.`,
    path: ROUTES.rentalDetail(product.slug),
    image:
      product.rentalImage ||
      product.images[0]?.url ||
      "/images/about/about-showroom.png",
    imageAlt: `${product.name} on rent`,
  });
}

export default async function RentalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await productsService.getBySlug(slug);

  if (!product || product.rentalEnabled !== true) {
    notFound();
  }

  const brands = await brandsService.getAll();
  const brandName = product.brandId
    ? brands.find((b) => b.id === product.brandId)?.name
    : undefined;

  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "Rentals", href: ROUTES.rentals },
    { label: product.name },
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <JsonLd data={buildRentalServiceJsonLd(product)} />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <RentalDetails product={product} brandName={brandName} />
      </div>
    </div>
  );
}
