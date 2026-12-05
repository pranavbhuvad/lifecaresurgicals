import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import { ProductGrid } from "../ProductGrid/ProductGrid";
import styles from "./RelatedProducts.module.css";

export interface RelatedProductsProps {
  products: Product[];
  brandNamesById?: Record<string, string>;
  className?: string;
}

export function RelatedProducts({
  products,
  brandNamesById = {},
  className,
}: RelatedProductsProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className={cn(styles.section, className)}>
      <SectionHeading
        eyebrow="Related Products"
        title="More in This Category"
      />
      <ProductGrid products={products} brandNamesById={brandNamesById} />
    </section>
  );
}
