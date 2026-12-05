import categoriesData from "@/data/categories.json";
import type { Category } from "@/types/category";

const categories = categoriesData as Category[];

export const categoriesService = {
  async getAll(): Promise<Category[]> {
    return categories
      .filter((category) => category.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async getBySlug(slug: string): Promise<Category | null> {
    return (
      categories.find(
        (category) => category.slug === slug && category.isActive
      ) ?? null
    );
  },
};
