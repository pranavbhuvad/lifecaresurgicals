import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./LoadingSpinner.module.css";

export interface LoadingSpinnerProps {
  children?: ReactNode;
  className?: string;
}

export function LoadingSpinner({ children, className }: LoadingSpinnerProps) {
  return <div className={cn(styles.root, className)}>{children}</div>;
}
