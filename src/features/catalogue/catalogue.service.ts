import { brandsService } from "@/services/brands.service";
import { categoriesService } from "@/services/categories.service";
import { productsService } from "@/services/products.service";
import type { Product, ProductFilterParams } from "@/types/product";
import { filterProducts } from "./catalogue.utils";

export const catalogueService = {
  async getCatalogueProducts(
    filters: ProductFilterParams = {}
  ): Promise<Product[]> {
    const [products, categories, brands] = await Promise.all([
      productsService.getAll(),
      categoriesService.getAll(),
      brandsService.getAll(),
    ]);

    const categoryIdsBySlug = Object.fromEntries(
      categories.map((category) => [category.slug, category.id])
    );
    const brandIdsBySlug = Object.fromEntries(
      brands.map((brand) => [brand.slug, brand.id])
    );
    const brandNamesById = Object.fromEntries(
      brands.map((brand) => [brand.id, brand.name])
    );

    return filterProducts(
      products,
      filters,
      categoryIdsBySlug,
      brandIdsBySlug,
      brandNamesById
    );
  },

  async getRelatedProducts(
    product: Product,
    limit = 4
  ): Promise<Product[]> {
    const products = await productsService.getByCategoryId(product.categoryId);
    return products
      .filter((candidate) => candidate.id !== product.id)
      .slice(0, limit);
  },
};
