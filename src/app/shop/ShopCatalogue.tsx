"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { EmptyState } from "@/components/common/EmptyState/EmptyState";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import {
  PRICE_RANGE_OPTIONS,
  ProductFilters,
} from "@/components/products/ProductFilters/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid/ProductGrid";
import { ProductSearch } from "@/components/products/ProductSearch/ProductSearch";
import { filterProducts } from "@/features/catalogue/catalogue.utils";
import { isPriceAvailable } from "@/lib/pricing";
import { ROUTES } from "@/lib/constants";
import type { Brand } from "@/types/brand";
import type { Category } from "@/types/category";
import type { Product, ProductSortOption } from "@/types/product";
import styles from "./ShopCatalogue.module.css";

export interface ShopCatalogueProps {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  lockedCategorySlug?: string;
}

export function ShopCatalogue({
  products,
  categories,
  brands,
  lockedCategorySlug,
}: ShopCatalogueProps) {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") ?? "";
  const initialCategory =
    lockedCategorySlug ?? searchParams.get("category") ?? "";

  const [search, setSearch] = useState(initialSearch);
  const [selectedCategorySlug, setSelectedCategorySlug] =
    useState(initialCategory);
  const [selectedBrandSlug, setSelectedBrandSlug] = useState("");
  const [selectedPriceRangeId, setSelectedPriceRangeId] = useState("all");
  const [sortBy, setSortBy] = useState<ProductSortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(24);

  const categoryIdsBySlug = useMemo(
    () =>
      Object.fromEntries(
        categories.map((category) => [category.slug, category.id])
      ),
    [categories]
  );

  const brandIdsBySlug = useMemo(
    () => Object.fromEntries(brands.map((brand) => [brand.slug, brand.id])),
    [brands]
  );

  const brandNamesById = useMemo(
    () => Object.fromEntries(brands.map((brand) => [brand.id, brand.name])),
    [brands]
  );

  const activeCategorySlug = lockedCategorySlug ?? selectedCategorySlug;

  const hasPricedProducts = useMemo(
    () => products.some((product) => isPriceAvailable(product.priceInPaise)),
    [products]
  );

  const selectedPriceRange = useMemo(
    () =>
      PRICE_RANGE_OPTIONS.find((range) => range.id === selectedPriceRangeId),
    [selectedPriceRangeId]
  );

  const filteredProducts = useMemo(
    () =>
      filterProducts(
        products,
        {
          categorySlug: activeCategorySlug || undefined,
          brandSlug: selectedBrandSlug || undefined,
          search: search || undefined,
          minPriceInPaise: selectedPriceRange?.minInPaise,
          maxPriceInPaise: selectedPriceRange?.maxInPaise,
          sortBy,
        },
        categoryIdsBySlug,
        brandIdsBySlug,
        brandNamesById
      ),
    [
      products,
      activeCategorySlug,
      selectedBrandSlug,
      search,
      selectedPriceRange,
      sortBy,
      categoryIdsBySlug,
      brandIdsBySlug,
      brandNamesById,
    ]
  );

  const hasActiveFilters = Boolean(
    (!lockedCategorySlug && selectedCategorySlug) ||
      selectedBrandSlug ||
      selectedPriceRangeId !== "all" ||
      search.trim()
  );

  function handleClearAll() {
    setSearch("");
    if (!lockedCategorySlug) {
      setSelectedCategorySlug("");
    }
    setSelectedBrandSlug("");
    setSelectedPriceRangeId("all");
    setSortBy("featured");
    setVisibleCount(24);
  }

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredProducts.length - visibleProducts.length);

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <ProductSearch value={search} onChange={setSearch} />
        </div>

        <div className={styles.toolbarRight}>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className={styles.mobileFilterBtn}
            aria-expanded={mobileFiltersOpen}
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Filters</span>
          </button>

          <div className={styles.sortWrap}>
            <label htmlFor="catalogue-sort" className={styles.sortLabel}>
              Sort by
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as ProductSortOption)
              }
              className={styles.sortSelect}
            >
              <option value="featured">Featured</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className={styles.countBar}>
        <span className={styles.countText}>
          Showing <strong>{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </span>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={handleClearAll}
            className={styles.resetInline}
          >
            Clear All Filters
          </button>
        ) : null}
      </div>

      <div className={styles.layout}>
        <ProductFilters
          categories={lockedCategorySlug ? undefined : categories}
          selectedCategorySlug={selectedCategorySlug}
          onCategoryChange={
            lockedCategorySlug ? undefined : setSelectedCategorySlug
          }
          brands={brands}
          selectedBrandSlug={selectedBrandSlug}
          onBrandChange={setSelectedBrandSlug}
          showPriceFilter={hasPricedProducts}
          selectedPriceRangeId={selectedPriceRangeId}
          onPriceRangeChange={setSelectedPriceRangeId}
          hasActiveFilters={hasActiveFilters}
          onClearAll={handleClearAll}
          mobileOpen={mobileFiltersOpen}
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />

        <div className={styles.resultsCol}>
          {products.length === 0 ? (
            <EmptyState
              title="No Products Listed Yet"
              description="Our product catalogue is currently being updated from our verified stock list. Contact our Pune store or enquire on WhatsApp for immediate pricing and availability."
              action={
                <>
                  <WhatsAppButton
                    label="Enquire on WhatsApp"
                    message="Hello LifeCare Surgicals, I would like to enquire about your product catalogue and pricing."
                  />
                  <Button href={ROUTES.contact} variant="outline">
                    Contact Us
                  </Button>
                </>
              }
            />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              title="No Matching Products Found"
              description="Try adjusting your search keywords or clearing your active filters to view available products."
              action={
                <>
                  {search.trim() ? (
                    <Button
                      onClick={() => setSearch("")}
                      variant="primary"
                    >
                      Reset Search
                    </Button>
                  ) : null}
                  <Button onClick={handleClearAll} variant="outline">
                    Clear All Filters
                  </Button>
                </>
              }
            />
          ) : (
            <>
              <ProductGrid
                products={visibleProducts}
                brandNamesById={brandNamesById}
                className={styles.productGrid}
              />
              {remainingCount > 0 ? (
                <div className={styles.loadMoreWrap}>
                  <Button
                    onClick={() => setVisibleCount((prev) => prev + 24)}
                    variant="outline"
                    size="lg"
                  >
                    Load More Products ({remainingCount} remaining)
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
