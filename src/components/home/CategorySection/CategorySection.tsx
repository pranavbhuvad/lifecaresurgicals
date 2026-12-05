import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryGrid } from "@/components/categories/CategoryGrid/CategoryGrid";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";
import styles from "./CategorySection.module.css";

export interface CategorySectionProps {
  categories: Category[];
  className?: string;
}

export function CategorySection({
  categories,
  className,
}: CategorySectionProps) {
  return (
    <section id="categories" className={cn(styles.section, className)}>
      <div className="container">
        <SectionHeading
          eyebrow="Product Categories"
          title="Everything for Support, Recovery and Care"
          subtitle="Browse our complete range of mobility aids, orthopedic supports, adult hygiene, and clinical medical equipment."
          action={
            <Link href={ROUTES.shop} className={styles.viewAll}>
              <span>View All Products</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        />

        <CategoryGrid categories={categories} />
      </div>
    </section>
  );
}
