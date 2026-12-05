import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductReview } from "@/types/product";
import styles from "./ReviewCard.module.css";

export interface ReviewCardProps {
  review: ProductReview;
  className?: string;
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  const starCount = Math.max(1, Math.min(5, Math.round(review.rating)));

  return (
    <article className={cn(styles.card, className)}>
      <div className={styles.topRow}>
        <div
          className={styles.stars}
          aria-label={`${starCount} out of 5 stars`}
        >
          {Array.from({ length: starCount }).map((_, index) => (
            <Star
              key={index}
              size={16}
              className={styles.star}
              aria-hidden="true"
            />
          ))}
        </div>
        <Quote size={20} className={styles.quoteIcon} aria-hidden="true" />
      </div>

      <p className={styles.comment}>&ldquo;{review.comment}&rdquo;</p>

      <div className={styles.footer}>
        <span className={styles.badge}>Google Review</span>
      </div>
    </article>
  );
}
