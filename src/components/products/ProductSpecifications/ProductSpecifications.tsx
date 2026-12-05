import { cn } from "@/lib/utils";
import type { ProductSpecification } from "@/types/product";
import styles from "./ProductSpecifications.module.css";

export interface ProductSpecificationsProps {
  specifications: ProductSpecification[];
  className?: string;
}

export function ProductSpecifications({
  specifications,
  className,
}: ProductSpecificationsProps) {
  if (specifications.length === 0) {
    return null;
  }

  return (
    <section className={cn(styles.section, className)}>
      <h2 className={styles.heading}>Specifications</h2>
      <dl className={styles.table}>
        {specifications.map((spec) => (
          <div key={spec.label} className={styles.row}>
            <dt className={styles.label}>{spec.label}</dt>
            <dd className={styles.value}>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
