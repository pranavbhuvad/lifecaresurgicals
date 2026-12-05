import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { assetUrl, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import styles from "./AboutSection.module.css";

export interface AboutSectionProps {
  className?: string;
}

export function AboutSection({ className }: AboutSectionProps) {
  return (
    <section className={cn(styles.section, className)}>
      <div className={cn("container", styles.grid)}>
        <div className={styles.mediaCol}>
          <div className={styles.imageWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl("/images/about/about-showroom.png")}
              alt="LifeCare Surgicals healthcare and medical supplies showroom in Pune"
              className={styles.image}
              loading="lazy"
            />
          </div>
          <div className={styles.locationBadge}>
            <MapPin size={18} className={styles.badgeIcon} aria-hidden="true" />
            <div>
              <span className={styles.badgeTitle}>Pune Store</span>
              <span className={styles.badgeSub}>
                Near Poona Hospital, Sadashiv Peth
              </span>
            </div>
          </div>
        </div>

        <div className={styles.contentCol}>
          <span className={styles.eyebrow}>Who We Are</span>
          <h2 className={styles.title}>About LifeCare Surgicals</h2>
          <p className={styles.description}>
            LifeCare Surgicals is a Pune-based supplier of surgical and
            healthcare products, committed to helping healthcare professionals
            and customers access a wide range of medical, orthopedic, mobility
            and patient-care essentials.
          </p>
          <div className={styles.actions}>
            <Button href={ROUTES.about} variant="primary" size="lg">
              <span>Know More</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
