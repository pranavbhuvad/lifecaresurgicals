import type { Metadata } from "next";
import {
  BASE_PATH,
  BUSINESS_CONTACT,
  CURRENCY_CODE,
  SITE_NAME,
  SITE_URL,
} from "./constants";
import { isPriceAvailable, paiseToRupees } from "./pricing";
import type { BreadcrumbItem } from "@/components/common/Breadcrumb/Breadcrumb";
import type { Product } from "@/types/product";

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") {
    return SITE_URL;
  }
  const stripped =
    BASE_PATH &&
    SITE_URL.endsWith(BASE_PATH) &&
    (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`))
      ? normalized.slice(BASE_PATH.length) || "/"
      : normalized;
  return stripped === "/" ? SITE_URL : `${SITE_URL}${stripped}`;
}

export function isPreviewEnvironment(): boolean {
  return (
    process.env.VERCEL_ENV === "preview" ||
    process.env.CONTEXT === "deploy-preview" ||
    process.env.NEXT_PUBLIC_NOINDEX === "true"
  );
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/healthcare/homepage-hero.png",
  imageAlt = `${SITE_NAME} — Surgical and Medical Supplies in Pune`,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const shouldNoIndex = noIndex || isPreviewEnvironment();

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: shouldNoIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BUSINESS_CONTACT.name,
    url: SITE_URL,
    logo: absoluteUrl("/images/branding/lifecare-logo.png"),
    telephone: BUSINESS_CONTACT.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONTACT.streetAddress,
      addressLocality: BUSINESS_CONTACT.city,
      addressRegion: BUSINESS_CONTACT.state,
      postalCode: BUSINESS_CONTACT.postalCode,
      addressCountry: BUSINESS_CONTACT.countryCode,
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: BUSINESS_CONTACT.name,
    description:
      "Surgical products wholesaler and medical equipment supplier in Sadashiv Peth, Pune.",
    url: SITE_URL,
    image: absoluteUrl("/images/about/about-showroom.png"),
    logo: absoluteUrl("/images/branding/lifecare-logo.png"),
    telephone: BUSINESS_CONTACT.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONTACT.streetAddress,
      addressLocality: BUSINESS_CONTACT.city,
      addressRegion: BUSINESS_CONTACT.state,
      postalCode: BUSINESS_CONTACT.postalCode,
      addressCountry: BUSINESS_CONTACT.countryCode,
    },
    areaServed: {
      "@type": "City",
      name: "Pune",
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

export function buildProductJsonLd(
  product: Product,
  brandName?: string,
  description?: string
) {
  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0];
  const productUrl = absoluteUrl(`/product/${product.slug}`);
  const hasPrice = isPriceAvailable(product.priceInPaise);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku || undefined,
    url: productUrl,
    image: primaryImage?.url ? [absoluteUrl(primaryImage.url)] : undefined,
    description:
      description ||
      product.shortDescription ||
      product.description ||
      `${product.name}${brandName ? ` by ${brandName}` : ""} available for enquiry at ${BUSINESS_CONTACT.name}, Pune.`,
    ...(brandName
      ? {
          brand: {
            "@type": "Brand",
            name: brandName,
          },
        }
      : {}),
    ...(hasPrice
      ? {
          offers: {
            "@type": "Offer",
            url: productUrl,
            priceCurrency: CURRENCY_CODE,
            price: paiseToRupees(product.priceInPaise as number).toFixed(2),
          },
        }
      : {}),
  };
}

export function buildRentalServiceJsonLd(product: Product) {
  const rentalUrl = absoluteUrl(`/rentals/${product.slug}`);
  const hasRate = isPriceAvailable(product.rentalPriceInPaise);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${product.name} — Equipment Rental`,
    serviceType: "Medical Equipment Rental",
    provider: {
      "@type": "MedicalBusiness",
      name: BUSINESS_CONTACT.name,
      telephone: BUSINESS_CONTACT.phoneDisplay,
    },
    areaServed: {
      "@type": "City",
      name: "Pune",
    },
    url: rentalUrl,
    ...(hasRate
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: CURRENCY_CODE,
            price: paiseToRupees(product.rentalPriceInPaise as number).toFixed(2),
          },
        }
      : {}),
  };
}

export function buildFaqJsonLd(
  items: ReadonlyArray<{ readonly q: string; readonly a: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
