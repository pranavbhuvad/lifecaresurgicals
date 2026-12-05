import type { ReactNode } from "react";
import { PackageSearch } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./EmptyState.module.css";

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn(styles.root, className)}>
      <div className={styles.iconWrap} aria-hidden="true">
        {icon ?? <PackageSearch size={28} />}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
