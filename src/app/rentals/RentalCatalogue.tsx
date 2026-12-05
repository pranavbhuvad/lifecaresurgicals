"use client";

import { useMemo, useState } from "react";
import { CalendarClock } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { EmptyState } from "@/components/common/EmptyState/EmptyState";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { ProductGrid } from "@/components/products/ProductGrid/ProductGrid";
import { ProductSearch } from "@/components/products/ProductSearch/ProductSearch";
import { filterProducts } from "@/features/catalogue/catalogue.utils";
import { ROUTES } from "@/lib/constants";
import type { Brand } from "@/types/brand";
import type { Category } from "@/types/category";
import type { Product, ProductSortOption } from "@/types/product";
import styles from "./rentals.module.css";

export interface RentalCatalogueProps {
  products: Product[];
  categories: Category[];
  brands: Brand[];
}

export function RentalCatalogue({
  products,
  categories,
  brands,
}: RentalCatalogueProps) {
  const [search, setSearch] = useState("");
  const [categorySlug, setCategorySlug] = useState("");
  const [sortBy, setSortBy] = useState<ProductSortOption>("featured");

  const categoryIdsBySlug = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, c.id])),
    [categories]
  );

  const brandNamesById = useMemo(
    () => Object.fromEntries(brands.map((b) => [b.id, b.name])),
    [brands]
  );

  const filtered = useMemo(
    () =>
      filterProducts(
        products,
        {
          categorySlug: categorySlug || undefined,
          search: search || undefined,
          sortBy,
        },
        categoryIdsBySlug,
        undefined,
        brandNamesById
      ),
    [products, categorySlug, search, sortBy, categoryIdsBySlug, brandNamesById]
  );

  if (products.length === 0) {
    return (
      <EmptyState
        title="Rental Equipment Listings Coming Soon"
        description="Online rental equipment listings are currently being configured. Contact LifeCare Surgicals on WhatsApp to enquire about wheelchairs, walkers, hospital beds, or patient-care equipment on rent in Pune."
        icon={<CalendarClock size={28} />}
        action={
          <>
            <WhatsAppButton
              label="Enquire for Rental on WhatsApp"
              message="Hello LifeCare Surgicals, I would like to enquire about medical equipment available on rent."
            />
            <Button href={ROUTES.shop} variant="outline">
              Browse Purchase Catalogue
            </Button>
          </>
        }
      />
    );
  }

  return (
    <div className={styles.catalogue}>
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <ProductSearch
            value={search}
            onChange={setSearch}
            placeholder="Search rental equipment..."
          />
        </div>

        <select
          aria-label="Filter rental category"
          value={categorySlug}
          onChange={(e) => setCategorySlug(e.target.value)}
          className={styles.select}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort rental equipment"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
          className={styles.select}
        >
          <option value="featured">Featured</option>
          <option value="name_asc">Name: A to Z</option>
          <option value="name_desc">Name: Z to A</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No Matching Rental Equipment"
          description="Try clearing your search or category filter."
          action={
            <Button
              onClick={() => {
                setSearch("");
                setCategorySlug("");
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
          }
        />
      ) : (
        <ProductGrid products={filtered} brandNamesById={brandNamesById} />
      )}
    </div>
  );
}
