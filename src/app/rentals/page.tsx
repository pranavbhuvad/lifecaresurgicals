import type { Metadata } from "next";
import { CalendarClock, ShieldCheck, Truck } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { ROUTES } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { brandsService } from "@/services/brands.service";
import { categoriesService } from "@/services/categories.service";
import { productsService } from "@/services/products.service";
import { RentalCatalogue } from "./RentalCatalogue";
import styles from "./rentals.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Medical Equipment on Rent in Pune | LifeCare Surgicals",
  description:
    "Enquire about wheelchairs, walkers, and patient-care medical equipment on rent in Pune from LifeCare Surgicals, Sadashiv Peth.",
  path: ROUTES.rentals,
  image: "/images/about/about-showroom.png",
  imageAlt: "Medical equipment on rent in Pune — LifeCare Surgicals",
});

export default async function RentalsPage() {
  const [rentalProducts, categories, brands] = await Promise.all([
    productsService.getRentalProducts(),
    categoriesService.getAll(),
    brandsService.getAll(),
  ]);

  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "Rentals" },
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <header className={styles.hero}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>Equipment Rental</span>
            <h1 className={styles.title}>Medical Equipment on Rent</h1>
            <p className={styles.description}>
              Need patient-care or mobility equipment for short-term recovery or
              home care in Pune? Submit a rental enquiry and our team will
              confirm availability, rental duration, refundable deposit, and
              delivery arrangements on WhatsApp.
            </p>
            <div className={styles.ctaRow}>
              <WhatsAppButton
                label="Enquire on WhatsApp"
                message="Hello LifeCare Surgicals, I would like to enquire about medical equipment on rent."
              />
            </div>
          </div>

          <div className={styles.infoCards}>
            <div className={styles.infoCard}>
              <CalendarClock size={20} className={styles.infoIcon} aria-hidden="true" />
              <div>
                <strong>Flexible Durations</strong>
                <p>Enquire for daily, weekly, or monthly rental periods.</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <Truck size={20} className={styles.infoIcon} aria-hidden="true" />
              <div>
                <strong>Coordinated Delivery</strong>
                <p>Delivery and collection terms confirmed directly by our team.</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <ShieldCheck size={20} className={styles.infoIcon} aria-hidden="true" />
              <div>
                <strong>Transparent Terms</strong>
                <p>Deposit and rental rates confirmed clearly before dispatch.</p>
              </div>
            </div>
          </div>
        </header>

        <RentalCatalogue
          products={rentalProducts}
          categories={categories}
          brands={brands}
        />
      </div>
    </div>
  );
}
