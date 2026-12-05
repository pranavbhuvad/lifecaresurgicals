import type { Metadata } from "next";
import {
  Building2,
  CalendarClock,
  Headset,
  PackageCheck,
  Ruler,
  ShoppingBag,
} from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { Button } from "@/components/common/Button/Button";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { ROUTES } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import styles from "./services.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Healthcare & Surgical Supply Services in Pune | LifeCare Surgicals",
  description:
    "Explore retail surgical supplies, orthopedic sizing guidance, hospital bulk supply, and medical equipment rental enquiries at LifeCare Surgicals, Pune.",
  path: ROUTES.services,
  image: "/images/about/about-showroom.png",
  imageAlt: "LifeCare Surgicals Services in Pune",
});

const SERVICES = [
  {
    icon: ShoppingBag,
    title: "Retail Healthcare & Surgical Supplies",
    description:
      "Direct access to orthopedic braces, mobility aids, adult hygiene, and diagnostic equipment for home and clinic care.",
    href: ROUTES.shop,
    cta: "Browse Products",
  },
  {
    icon: Ruler,
    title: "Orthopedic Size & Product Guidance",
    description:
      "Support from our team over phone and WhatsApp to help choose the right brace, belt, collar, or stocking size before ordering.",
    href: ROUTES.contact,
    cta: "Ask Our Team",
  },
  {
    icon: Building2,
    title: "Hospital & Clinic Bulk Supply",
    description:
      "Wholesale supply and bulk quote enquiries for hospitals, clinics, nursing homes, doctors, and medical distributors.",
    href: ROUTES.hospitals,
    cta: "Request Bulk Quote",
  },
  {
    icon: CalendarClock,
    title: "Medical Equipment Rental Enquiries",
    description:
      "Short-term and monthly rental enquiries for patient-care and mobility equipment with coordinated Pune delivery.",
    href: ROUTES.rentals,
    cta: "Explore Rentals",
  },
  {
    icon: PackageCheck,
    title: "WhatsApp Order Coordination",
    description:
      "Simple cart and enquiry submission via WhatsApp with no online payment required—availability and delivery are confirmed directly.",
    href: ROUTES.cart,
    cta: "View Cart",
  },
  {
    icon: Headset,
    title: "Local Store Support in Pune",
    description:
      "Visit our store near Poona Hospital, Sadashiv Peth, Pune for in-person assistance and product pickup.",
    href: ROUTES.contact,
    cta: "Store Location",
  },
] as const;

export default function ServicesPage() {
  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "Services" },
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <header className={styles.header}>
          <span className={styles.eyebrow}>How We Help</span>
          <h1 className={styles.title}>Our Healthcare Supply Services</h1>
          <p className={styles.subtitle}>
            Supporting patients, caregivers, healthcare professionals, and
            institutions across Pune with dependable surgical and patient-care
            solutions.
          </p>
        </header>

        <div className={styles.grid}>
          {SERVICES.map(({ icon: Icon, title, description, href, cta }) => (
            <article key={title} className={styles.card}>
              <div className={styles.iconBox} aria-hidden="true">
                <Icon size={22} />
              </div>
              <h2 className={styles.cardTitle}>{title}</h2>
              <p className={styles.cardDesc}>{description}</p>
              <div className={styles.cardFooter}>
                <Button href={href} variant="outline" size="sm">
                  {cta}
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.ctaBanner}>
          <div>
            <h2 className={styles.bannerTitle}>Need Assistance Selecting Products?</h2>
            <p className={styles.bannerText}>
              Message LifeCare Surgicals on WhatsApp for quick help with sizes,
              pricing, or bulk availability.
            </p>
          </div>
          <WhatsAppButton label="Chat on WhatsApp" />
        </div>
      </div>
    </div>
  );
}
