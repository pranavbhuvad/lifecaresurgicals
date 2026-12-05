import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { assetUrl, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";
import styles from "./CategoryCard.module.css";

export interface CategoryCardProps {
  category: Category;
  className?: string;
}

export function CategoryCard({ category, className }: CategoryCardProps) {
  return (
    <Link
      href={ROUTES.category(category.slug)}
      className={cn(styles.card, className)}
    >
      <div className={styles.imageWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetUrl(category.imageUrl)}
          alt={category.name}
          className={styles.image}
          loading="lazy"
        />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{category.name}</h3>
        <p className={styles.description}>{category.description}</p>
        <span className={styles.explore}>
          <span>Explore</span>
          <ArrowRight size={15} className={styles.arrow} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
