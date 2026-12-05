import type { Metadata } from "next";
import { Building2, CheckCircle2 } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { Button } from "@/components/common/Button/Button";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { ROUTES } from "@/lib/constants";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { BulkQuoteForm } from "./BulkQuoteForm";
import styles from "./hospitals.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Hospital & Bulk Surgical Supplies in Pune | LifeCare Surgicals",
  description:
    "Wholesale surgical, orthopedic, and patient-care supply enquiries for hospitals, clinics, nursing homes, and medical distributors in Pune.",
  path: ROUTES.hospitals,
  image: "/images/banners/bulk-supply.png",
  imageAlt: "Hospital & Bulk Surgical Supplies — LifeCare Surgicals",
});

const SEGMENTS = [
  "Hospitals & Multispeciality Centres",
  "Clinics & Physiotherapy Practices",
  "Nursing Homes & Elder Care",
  "Medical Stores & Distributors",
] as const;

export default function HospitalsPage() {
  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "Hospital & Bulk Orders" },
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <div className={styles.grid}>
          <div className={styles.infoCol}>
            <span className={styles.eyebrow}>Institutional Supply</span>
            <h1 className={styles.title}>
              Your Trusted Surgical Supply Partner
            </h1>
            <p className={styles.subtitle}>
              Explore surgical, orthopedic, mobility, and patient-care products
              for hospitals, clinics, nursing homes, and medical distributors.
            </p>

            <ul className={styles.segmentList}>
              {SEGMENTS.map((segment) => (
                <li key={segment} className={styles.segmentItem}>
                  <CheckCircle2
                    size={18}
                    className={styles.checkIcon}
                    aria-hidden="true"
                  />
                  <span>{segment}</span>
                </li>
              ))}
            </ul>

            <div className={styles.bannerCard}>
              <Building2 size={22} className={styles.bannerIcon} aria-hidden="true" />
              <div>
                <strong>Browse Full 446-Product Catalogue</strong>
                <p>
                  Review SKUs and specifications before submitting your bulk
                  enquiry.
                </p>
                <Button href={ROUTES.shop} variant="outline" size="sm">
                  Open Shop Catalogue
                </Button>
              </div>
            </div>
          </div>

          <BulkQuoteForm />
        </div>
      </div>
    </div>
  );
}
