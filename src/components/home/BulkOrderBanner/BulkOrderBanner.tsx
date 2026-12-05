import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { assetUrl, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import styles from "./BulkOrderBanner.module.css";

export interface BulkOrderBannerProps {
  className?: string;
}

const SEGMENTS = [
  "Hospitals",
  "Clinics",
  "Nursing Homes",
  "Medical Distributors",
] as const;

export function BulkOrderBanner({ className }: BulkOrderBannerProps) {
  return (
    <section className={cn(styles.section, className)}>
      <div className="container">
        <div className={styles.banner}>
          <div
            className={styles.overlay}
            style={{
              backgroundImage: `url("${assetUrl("/images/banners/bulk-supply.png")}")`,
            }}
            aria-hidden="true"
          />
          <div className={styles.content}>
            <span className={styles.eyebrow}>Hospital &amp; Bulk Supply</span>
            <h2 className={styles.title}>
              Your Trusted Surgical Supply Partner
            </h2>
            <p className={styles.description}>
              Explore surgical and healthcare products for hospitals, clinics,
              nursing homes and medical distributors.
            </p>

            <div className={styles.tags}>
              {SEGMENTS.map((segment) => (
                <span key={segment} className={styles.tag}>
                  {segment}
                </span>
              ))}
            </div>

            <div className={styles.actions}>
              <Button href={ROUTES.hospitals} variant="secondary" size="lg">
                <span>Request Bulk Quote</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button
                href={ROUTES.contact}
                variant="outline"
                size="lg"
                className={styles.contactBtn}
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
