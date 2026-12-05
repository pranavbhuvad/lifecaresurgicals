import type { Metadata } from "next";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { Button } from "@/components/common/Button/Button";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { WhyChooseUs } from "@/components/home/WhyChooseUs/WhyChooseUs";
import { assetUrl, BUSINESS_CONTACT, ROUTES } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import styles from "./about.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "About LifeCare Surgicals — Surgical & Medical Supplier in Pune",
  description:
    "LifeCare Surgicals is a Pune-based supplier of surgical, orthopedic, mobility, and patient-care products near Poona Hospital, Sadashiv Peth.",
  path: ROUTES.about,
  image: "/images/about/about-showroom.png",
  imageAlt: "LifeCare Surgicals showroom in Pune",
});

export default function AboutPage() {
  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "About Us" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <section className={styles.page}>
        <div className="container">
          <Breadcrumb items={breadcrumbItems} />

          <div className={styles.grid}>
            <div className={styles.mediaWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl("/images/about/about-showroom.png")}
                alt="LifeCare Surgicals store interior in Pune"
                className={styles.image}
              />
            </div>

            <div className={styles.content}>
              <span className={styles.eyebrow}>About Us</span>
              <h1 className={styles.title}>About LifeCare Surgicals</h1>
              <p className={styles.lead}>
                LifeCare Surgicals is a Pune-based supplier of surgical and
                healthcare products, committed to helping healthcare
                professionals and customers access a wide range of medical,
                orthopedic, mobility and patient-care essentials.
              </p>
              <p className={styles.body}>
                Located opposite Visawa Maruti Mandir near Poona Hospital in
                Sadashiv Peth, Pune, we serve individual patients, caregivers,
                clinics, nursing homes, hospitals, and medical distributors with
                transparent pricing and personal support via phone and WhatsApp.
              </p>

              <div className={styles.infoBox}>
                <div className={styles.infoRow}>
                  <MapPin size={18} className={styles.icon} aria-hidden="true" />
                  <span>{BUSINESS_CONTACT.address}</span>
                </div>
                <div className={styles.infoRow}>
                  <Phone size={18} className={styles.icon} aria-hidden="true" />
                  <a href={BUSINESS_CONTACT.phoneHref} className={styles.phone}>
                    {BUSINESS_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className={styles.actions}>
                <Button href={ROUTES.shop} variant="primary" size="lg">
                  <span>Explore Our Products</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Button>
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  message="Hello LifeCare Surgicals, I would like to know more about your products."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs className={cn(styles.whySection)} />
    </>
  );
}
