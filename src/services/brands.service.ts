import brandsData from "@/data/brands.json";
import type { Brand } from "@/types/brand";

const brands = brandsData as Brand[];

export const brandsService = {
  async getAll(): Promise<Brand[]> {
    return brands.filter((brand) => brand.isActive);
  },

  async getBySlug(slug: string): Promise<Brand | null> {
    return (
      brands.find((brand) => brand.slug === slug && brand.isActive) ?? null
    );
  },
};
