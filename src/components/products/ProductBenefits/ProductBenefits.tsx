import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./ProductBenefits.module.css";

export interface ProductBenefitsProps {
  children?: ReactNode;
  className?: string;
}

export function ProductBenefits({ children, className }: ProductBenefitsProps) {
  return <div className={cn(styles.root, className)}>{children}</div>;
}
