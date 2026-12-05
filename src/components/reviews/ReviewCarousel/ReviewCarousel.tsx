"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductReview } from "@/types/product";
import { ReviewCard } from "../ReviewCard/ReviewCard";
import styles from "./ReviewCarousel.module.css";

export interface ReviewCarouselProps {
  reviews: ProductReview[];
  className?: string;
}

export function ReviewCarousel({ reviews, className }: ReviewCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (reviews.length === 0) {
    return null;
  }

  function handlePrev() {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className={cn(styles.root, className)}>
      <div className={styles.desktopGrid}>
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      <div className={styles.mobileCarousel}>
        <div className={styles.slideViewport}>
          <ReviewCard review={reviews[activeIndex]} />
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            onClick={handlePrev}
            className={styles.navBtn}
            aria-label="Previous review"
          >
            <ChevronLeft size={18} />
          </button>

          <div className={styles.dots} role="tablist" aria-label="Review slides">
            {reviews.map((review, index) => (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show review ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  styles.dot,
                  index === activeIndex && styles.dotActive
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className={styles.navBtn}
            aria-label="Next review"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
