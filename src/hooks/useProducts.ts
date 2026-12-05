"use client";

import { useQuery } from "@tanstack/react-query";
import { catalogueService } from "@/features/catalogue/catalogue.service";
import type { ProductFilterParams } from "@/types/product";

export function useProducts(filters: ProductFilterParams = {}) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => catalogueService.getCatalogueProducts(filters),
  });
}
