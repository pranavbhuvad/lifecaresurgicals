import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./ErrorMessage.module.css";

export interface ErrorMessageProps {
  children?: ReactNode;
  className?: string;
}

export function ErrorMessage({ children, className }: ErrorMessageProps) {
  return <div className={cn(styles.root, className)}>{children}</div>;
}
