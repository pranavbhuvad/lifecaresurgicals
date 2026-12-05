import productsData from "@/data/products.json";
import reviewsData from "@/data/reviews.json";
import type { CommercialMode, Product, ProductReview } from "@/types/product";

const products = productsData as Product[];
const reviews = reviewsData as ProductReview[];

export function getProductCommercialMode(product: Product): CommercialMode {
  if (product.commercialMode) {
    return product.commercialMode;
  }
  if (product.rentalEnabled) {
    return "BOTH";
  }
  return "BUY";
}

export const productsService = {
  async getAll(): Promise<Product[]> {
    return products;
  },

  async getBySlug(slug: string): Promise<Product | null> {
    return products.find((product) => product.slug === slug) ?? null;
  },

  async getByCategoryId(categoryId: string): Promise<Product[]> {
    return products.filter((product) => product.categoryId === categoryId);
  },

  async getFeatured(): Promise<Product[]> {
    return products.filter((product) => product.isFeatured);
  },

  async getRentalProducts(): Promise<Product[]> {
    return products.filter((product) => product.rentalEnabled === true);
  },

  async getReviews(): Promise<ProductReview[]> {
    return reviews;
  },
};
