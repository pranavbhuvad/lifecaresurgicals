import {
  ArrowRight,
  BadgeCheck,
  IndianRupee,
  Headset,
  Tag,
  Star,
} from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { assetUrl, BUSINESS_CONTACT, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import styles from "./HeroSection.module.css";

export interface HeroSectionProps {
  className?: string;
}

const TRUST_INDICATORS = [
  { icon: BadgeCheck, label: "Trusted Quality" },
  { icon: IndianRupee, label: "Competitive Pricing" },
  { icon: Headset, label: "Expert Support" },
  { icon: Tag, label: "Affordable Solutions" },
] as const;

export function HeroSection({ className }: HeroSectionProps) {
  return (
    <section className={cn(styles.section, className)}>
      <div className={cn("container", styles.grid)}>
        <div className={styles.content}>
          <span className={styles.brandEyebrow}>LifeCare Surgicals</span>

          <h1 className={styles.headline}>
            Your Care, <span className={styles.accent}>Our Priority</span>
          </h1>

          <p className={styles.supportingHeadline}>
            Quality Healthcare Solutions for a Better Life
          </p>

          <p className={styles.description}>
            Discover a wide range of surgical, orthopedic, mobility and
            patient-care products designed to support healthcare professionals
            and everyday needs.
          </p>

          <div className={styles.ctaGroup}>
            <Button href={ROUTES.shop} variant="primary" size="lg">
              <span>Shop Now</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Button>

            <Button
              href="#featured-products"
              variant="outline"
              size="lg"
            >
              Explore Products
            </Button>

            <WhatsAppButton
              label="Enquire on WhatsApp"
              message="Hello LifeCare Surgicals, I would like to enquire about your surgical and healthcare products."
              className={styles.whatsappCta}
            />
          </div>

          <div className={styles.trustGrid}>
            {TRUST_INDICATORS.map(({ icon: Icon, label }) => (
              <div key={label} className={styles.trustItem}>
                <span className={styles.trustIcon} aria-hidden="true">
                  <Icon size={17} />
                </span>
                <span className={styles.trustLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.mediaCol}>
          <div className={styles.glowOrb} aria-hidden="true" />
          <div className={styles.imageFrame}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl("/images/healthcare/homepage-hero.png")}
              alt="Orthopedic knee brace, back support belt, wrist brace, insoles and a blood pressure monitor"
              className={styles.heroImage}
            />
          </div>

          <div className={styles.ratingCard}>
            <div className={styles.ratingScore}>
              {BUSINESS_CONTACT.googleRating}
            </div>
            <div className={styles.ratingDetails}>
              <div className={styles.stars} aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={14}
                    className={styles.star}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className={styles.ratingText}>
                {BUSINESS_CONTACT.googleReviewCount} Google Reviews · Pune
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
