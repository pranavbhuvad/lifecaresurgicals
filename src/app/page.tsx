import type { Metadata } from "next";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection/HeroSection";
import { CategorySection } from "@/components/home/CategorySection/CategorySection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts/FeaturedProducts";
import { AboutSection } from "@/components/home/AboutSection/AboutSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs/WhyChooseUs";
import { ReviewsSection } from "@/components/home/ReviewsSection/ReviewsSection";
import { BulkOrderBanner } from "@/components/home/BulkOrderBanner/BulkOrderBanner";
import { Button } from "@/components/common/Button/Button";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { BUSINESS_CONTACT, ROUTES } from "@/lib/constants";
import { buildLocalBusinessJsonLd, buildPageMetadata } from "@/lib/seo";
import { brandsService } from "@/services/brands.service";
import { categoriesService } from "@/services/categories.service";
import { productsService } from "@/services/products.service";
import { cn } from "@/lib/utils";
import styles from "./page.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "LifeCare Surgicals | Surgical & Medical Equipment Supplier in Pune",
  description:
    "Shop surgical supplies, orthopedic supports, mobility aids, adult hygiene, and medical equipment in Pune from LifeCare Surgicals near Poona Hospital, Sadashiv Peth.",
  path: ROUTES.home,
  image: "/images/healthcare/homepage-hero.png",
  imageAlt: "LifeCare Surgicals — Surgical, orthopedic, and medical supplies in Pune",
});

export default async function HomePage() {
  const [categories, featuredProducts, brands, reviews] = await Promise.all([
    categoriesService.getAll(),
    productsService.getFeatured(),
    brandsService.getAll(),
    productsService.getReviews(),
  ]);

  const brandNamesById = Object.fromEntries(
    brands.map((brand) => [brand.id, brand.name])
  );

  return (
    <>
      <JsonLd data={buildLocalBusinessJsonLd()} />
      <HeroSection />
      <CategorySection categories={categories} />
      <FeaturedProducts
        products={featuredProducts}
        brandNamesById={brandNamesById}
      />
      <AboutSection />
      <WhyChooseUs />
      <ReviewsSection reviews={reviews} />
      <BulkOrderBanner />

      <section className={styles.contactSection}>
        <div className={cn("container", styles.contactGrid)}>
          <div className={styles.contactInfo}>
            <span className={styles.eyebrow}>Visit &amp; Connect</span>
            <h2 className={styles.title}>{BUSINESS_CONTACT.name}</h2>
            <p className={styles.subtitle}>
              Visit our Pune store near Poona Hospital or reach out by phone or
              WhatsApp for product enquiries and bulk orders.
            </p>

            <div className={styles.detailList}>
              <div className={styles.detailItem}>
                <span className={styles.detailIcon} aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div>
                  <span className={styles.detailLabel}>Store Address</span>
                  <p className={styles.detailValue}>
                    {BUSINESS_CONTACT.address}
                  </p>
                </div>
              </div>

              <div className={styles.detailItem}>
                <span className={styles.detailIcon} aria-hidden="true">
                  <Phone size={19} />
                </span>
                <div>
                  <span className={styles.detailLabel}>Phone</span>
                  <a
                    href={BUSINESS_CONTACT.phoneHref}
                    className={styles.phoneLink}
                  >
                    {BUSINESS_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.contactActions}>
              <Button href={BUSINESS_CONTACT.phoneHref} variant="primary">
                <Phone size={16} aria-hidden="true" />
                <span>Call Now</span>
              </Button>

              <WhatsAppButton
                label="WhatsApp"
                message="Hello LifeCare Surgicals, I would like to connect with your Pune store."
              />

              <Button href={ROUTES.contact} variant="outline">
                Contact Us
              </Button>

              <Button
                href={BUSINESS_CONTACT.googleMapsUrl}
                external
                variant="ghost"
              >
                <span>Open in Maps</span>
                <ExternalLink size={15} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className={styles.mapCard}>
            <iframe
              title="LifeCare Surgicals Pune Location Map"
              src={BUSINESS_CONTACT.googleMapsEmbedUrl}
              className={styles.mapFrame}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
