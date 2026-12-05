import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./ProductGrid.module.css";

export interface ProductGridProps {
  products: Product[];
  brandNamesById?: Record<string, string>;
  className?: string;
}

export function ProductGrid({
  products,
  brandNamesById = {},
  className,
}: ProductGridProps) {
  return (
    <div className={cn(styles.grid, className)}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          brandName={
            product.brandId ? brandNamesById[product.brandId] : undefined
          }
        />
      ))}
    </div>
  );
}
