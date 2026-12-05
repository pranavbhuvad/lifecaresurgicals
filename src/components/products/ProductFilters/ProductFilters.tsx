"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Brand } from "@/types/brand";
import type { Category } from "@/types/category";
import styles from "./ProductFilters.module.css";

export interface PriceRangeOption {
  id: string;
  label: string;
  minInPaise?: number;
  maxInPaise?: number;
}

export const PRICE_RANGE_OPTIONS: PriceRangeOption[] = [
  { id: "all", label: "All Prices" },
  { id: "under-500", label: "Under ₹500", maxInPaise: 50000 },
  { id: "500-1500", label: "₹500 – ₹1,500", minInPaise: 50000, maxInPaise: 150000 },
  { id: "1500-3000", label: "₹1,500 – ₹3,000", minInPaise: 150000, maxInPaise: 300000 },
  { id: "above-3000", label: "Above ₹3,000", minInPaise: 300000 },
];

export interface ProductFiltersProps {
  categories?: Category[];
  selectedCategorySlug?: string;
  onCategoryChange?: (slug: string) => void;
  brands?: Brand[];
  selectedBrandSlug?: string;
  onBrandChange?: (slug: string) => void;
  showPriceFilter: boolean;
  selectedPriceRangeId: string;
  onPriceRangeChange: (id: string) => void;
  hasActiveFilters: boolean;
  onClearAll: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  className?: string;
}

export function ProductFilters({
  categories,
  selectedCategorySlug = "",
  onCategoryChange,
  brands = [],
  selectedBrandSlug = "",
  onBrandChange,
  showPriceFilter,
  selectedPriceRangeId,
  onPriceRangeChange,
  hasActiveFilters,
  onClearAll,
  mobileOpen = false,
  onCloseMobile,
  className,
}: ProductFiltersProps) {
  return (
    <aside
      className={cn(
        styles.sidebar,
        mobileOpen && styles.mobileVisible,
        className
      )}
      aria-label="Product filters"
    >
      <div className={styles.header}>
        <div className={styles.headerTitle}>
          <SlidersHorizontal size={17} aria-hidden="true" />
          <span>Filters</span>
        </div>
        <div className={styles.headerActions}>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={onClearAll}
              className={styles.clearBtn}
            >
              Clear All
            </button>
          ) : null}
          {onCloseMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              className={styles.closeMobileBtn}
              aria-label="Close filters"
            >
              <X size={18} />
            </button>
          ) : null}
        </div>
      </div>

      {categories && categories.length > 0 && onCategoryChange ? (
        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Categories</h3>
          <div className={styles.optionList}>
            <label className={styles.optionLabel}>
              <input
                type="radio"
                name="category-filter"
                checked={selectedCategorySlug === ""}
                onChange={() => onCategoryChange("")}
              />
              <span>All Categories</span>
            </label>
            {categories.map((category) => (
              <label key={category.id} className={styles.optionLabel}>
                <input
                  type="radio"
                  name="category-filter"
                  checked={selectedCategorySlug === category.slug}
                  onChange={() => onCategoryChange(category.slug)}
                />
                <span>{category.name}</span>
              </label>
            ))}
          </div>
        </div>
      ) : null}

      {brands.length > 0 && onBrandChange ? (
        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Brands</h3>
          <div className={styles.optionList}>
            <label className={styles.optionLabel}>
              <input
                type="radio"
                name="brand-filter"
                checked={selectedBrandSlug === ""}
                onChange={() => onBrandChange("")}
              />
              <span>All Brands</span>
            </label>
            {brands.map((brand) => (
              <label key={brand.id} className={styles.optionLabel}>
                <input
                  type="radio"
                  name="brand-filter"
                  checked={selectedBrandSlug === brand.slug}
                  onChange={() => onBrandChange(brand.slug)}
                />
                <span>{brand.name}</span>
              </label>
            ))}
          </div>
        </div>
      ) : null}

      {showPriceFilter ? (
        <div className={styles.group}>
          <h3 className={styles.groupTitle}>Price</h3>
          <div className={styles.optionList}>
            {PRICE_RANGE_OPTIONS.map((range) => (
              <label key={range.id} className={styles.optionLabel}>
                <input
                  type="radio"
                  name="price-filter"
                  checked={selectedPriceRangeId === range.id}
                  onChange={() => onPriceRangeChange(range.id)}
                />
                <span>{range.label}</span>
              </label>
            ))}
          </div>
        </div>
      ) : null}
    </aside>
  );
}
