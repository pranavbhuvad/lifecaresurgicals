"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./ProductSearch.module.css";

export interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  className?: string;
}

export function ProductSearch({
  value,
  onChange,
  placeholder = "Search by product name, brand, or SKU...",
  label = "Search products",
  className,
}: ProductSearchProps) {
  return (
    <div className={cn(styles.root, className)}>
      <label htmlFor="catalogue-search-input" className={styles.srOnly}>
        {label}
      </label>
      <Search size={18} className={styles.icon} aria-hidden="true" />
      <input
        id="catalogue-search-input"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={styles.input}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          className={styles.clearBtn}
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      ) : null}
    </div>
  );
}
