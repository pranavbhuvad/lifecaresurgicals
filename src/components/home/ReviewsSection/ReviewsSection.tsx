import { Star, ExternalLink } from "lucide-react";
import { ReviewCarousel } from "@/components/reviews/ReviewCarousel/ReviewCarousel";
import { BUSINESS_CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ProductReview } from "@/types/product";
import styles from "./ReviewsSection.module.css";

export interface ReviewsSectionProps {
  reviews: ProductReview[];
  className?: string;
}

export function ReviewsSection({ reviews, className }: ReviewsSectionProps) {
  return (
    <section className={cn(styles.section, className)}>
      <div className="container">
        <div className={styles.summaryBanner}>
          <div className={styles.scoreBlock}>
            <span className={styles.scoreValue}>
              {BUSINESS_CONTACT.googleRating}/5
            </span>
            <div className={styles.stars} aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={18}
                  className={styles.star}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className={styles.reviewCount}>
              {BUSINESS_CONTACT.googleReviewCount} Google Reviews
            </span>
          </div>

          <div className={styles.headingBlock}>
            <span className={styles.eyebrow}>Customer Reviews</span>
            <h2 className={styles.title}>What Our Customers Say</h2>
            <p className={styles.subtitle}>
              Trusted by patients, caregivers, and healthcare professionals in
              Pune.
            </p>
          </div>

          <a
            href={BUSINESS_CONTACT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.googleLink}
          >
            <span>View on Google</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>

        <ReviewCarousel reviews={reviews} />
      </div>
    </section>
  );
}
