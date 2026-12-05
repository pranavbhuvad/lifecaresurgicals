import { productsService } from "@/services/products.service";
import type { Product } from "@/types/product";

export const wishlistService = {
  async resolveProducts(productIds: string[]): Promise<Product[]> {
    if (productIds.length === 0) {
      return [];
    }

    const idSet = new Set(productIds);
    const allProducts = await productsService.getAll();
    return allProducts.filter((product) => idSet.has(product.id));
  },
};
