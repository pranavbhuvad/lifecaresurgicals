import type { Metadata } from "next";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { Button } from "@/components/common/Button/Button";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { BUSINESS_CONTACT, ROUTES } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { ContactFormClient } from "./ContactFormClient";
import styles from "./contact.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact LifeCare Surgicals | Sadashiv Peth, Pune",
  description:
    "Visit LifeCare Surgicals opposite Visawa Maruti Mandir, Near Poona Hospital, Sadashiv Peth, Pune or call +91 88041 38804.",
  path: ROUTES.contact,
  image: "/images/about/about-showroom.png",
  imageAlt: "Contact LifeCare Surgicals in Sadashiv Peth, Pune",
});

export default function ContactPage() {
  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "Contact Us" },
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <header className={styles.header}>
          <span className={styles.eyebrow}>Get In Touch</span>
          <h1 className={styles.title}>Contact LifeCare Surgicals</h1>
          <p className={styles.subtitle}>
            Visit our Pune store or contact our team by phone or WhatsApp for
            product availability, sizing guidance, and bulk enquiries.
          </p>
        </header>

        <div className={styles.grid}>
          <div className={styles.infoCol}>
            <div className={styles.card}>
              <div className={styles.infoItem}>
                <MapPin size={20} className={styles.icon} aria-hidden="true" />
                <div>
                  <span className={styles.itemLabel}>Store Address</span>
                  <p className={styles.itemValue}>{BUSINESS_CONTACT.address}</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <Phone size={20} className={styles.icon} aria-hidden="true" />
                <div>
                  <span className={styles.itemLabel}>Phone</span>
                  <a href={BUSINESS_CONTACT.phoneHref} className={styles.phone}>
                    {BUSINESS_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className={styles.actions}>
                <Button href={BUSINESS_CONTACT.phoneHref} variant="primary">
                  Call Now
                </Button>
                <WhatsAppButton label="WhatsApp Us" />
                <Button
                  href={BUSINESS_CONTACT.googleMapsUrl}
                  external
                  variant="outline"
                >
                  <span>Google Maps</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className={styles.mapCard}>
              <iframe
                title="LifeCare Surgicals Pune Location"
                src={BUSINESS_CONTACT.googleMapsEmbedUrl}
                className={styles.mapFrame}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}
