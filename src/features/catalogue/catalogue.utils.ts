import { isPriceAvailable } from "@/lib/pricing";
import type { Product, ProductFilterParams } from "@/types/product";

export function filterProducts(
  products: Product[],
  filters: ProductFilterParams,
  categoryIdsBySlug?: Record<string, string>,
  brandIdsBySlug?: Record<string, string>,
  brandNamesById?: Record<string, string>
): Product[] {
  const normalizedSearch = filters.search?.trim().toLowerCase() ?? "";

  const filtered = products.filter((product) => {
    if (filters.categorySlug && categoryIdsBySlug) {
      const targetCategoryId = categoryIdsBySlug[filters.categorySlug];
      if (!targetCategoryId || product.categoryId !== targetCategoryId) {
        return false;
      }
    }

    if (filters.brandSlug && brandIdsBySlug) {
      const targetBrandId = brandIdsBySlug[filters.brandSlug];
      if (!targetBrandId || product.brandId !== targetBrandId) {
        return false;
      }
    }

    if (
      typeof filters.minPriceInPaise === "number" ||
      typeof filters.maxPriceInPaise === "number"
    ) {
      if (!isPriceAvailable(product.priceInPaise)) {
        return false;
      }
      if (
        typeof filters.minPriceInPaise === "number" &&
        product.priceInPaise < filters.minPriceInPaise
      ) {
        return false;
      }
      if (
        typeof filters.maxPriceInPaise === "number" &&
        product.priceInPaise > filters.maxPriceInPaise
      ) {
        return false;
      }
    }

    if (filters.onlyInStock && product.availabilityStatus === "OUT_OF_STOCK") {
      return false;
    }

    if (filters.onlyFeatured && !product.isFeatured) {
      return false;
    }

    if (normalizedSearch) {
      const brandName =
        product.brandId && brandNamesById
          ? brandNamesById[product.brandId] ?? ""
          : "";

      const haystack = [
        product.name,
        product.sku,
        brandName,
        product.shortDescription,
        ...product.tags,
      ]
        .join(" ")
        .toLowerCase();

      if (!haystack.includes(normalizedSearch)) {
        return false;
      }
    }

    return true;
  });

  switch (filters.sortBy) {
    case "name_asc":
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    case "name_desc":
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    case "price_asc":
      return [...filtered].sort((a, b) => {
        if (a.priceInPaise === null && b.priceInPaise === null) return 0;
        if (a.priceInPaise === null) return 1;
        if (b.priceInPaise === null) return -1;
        return a.priceInPaise - b.priceInPaise;
      });
    case "price_desc":
      return [...filtered].sort((a, b) => {
        if (a.priceInPaise === null && b.priceInPaise === null) return 0;
        if (a.priceInPaise === null) return 1;
        if (b.priceInPaise === null) return -1;
        return b.priceInPaise - a.priceInPaise;
      });
    case "featured":
      return [...filtered].sort(
        (a, b) => Number(b.isFeatured) - Number(a.isFeatured)
      );
    default:
      return filtered;
  }
}
