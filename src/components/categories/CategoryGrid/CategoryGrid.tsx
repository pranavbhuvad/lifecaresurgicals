import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";
import { CategoryCard } from "../CategoryCard/CategoryCard";
import styles from "./CategoryGrid.module.css";

export interface CategoryGridProps {
  categories: Category[];
  className?: string;
}

export function CategoryGrid({ categories, className }: CategoryGridProps) {
  return (
    <div className={cn(styles.grid, className)}>
      {categories.map((category) => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  );
}
