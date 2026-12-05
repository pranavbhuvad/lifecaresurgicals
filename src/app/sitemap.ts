import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/constants";
import { absoluteUrl } from "@/lib/seo";
import { categoriesService } from "@/services/categories.service";
import { productsService } from "@/services/products.service";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, rentalProducts] = await Promise.all([
    categoriesService.getAll(),
    productsService.getAll(),
    productsService.getRentalProducts(),
  ]);

  const staticRoutes = [
    ROUTES.home,
    ROUTES.shop,
    ROUTES.rentals,
    ROUTES.about,
    ROUTES.services,
    ROUTES.hospitals,
    ROUTES.contact,
    ROUTES.faq,
  ].map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: "weekly" as const,
    priority: route === ROUTES.home ? 1 : 0.8,
  }));

  const categoryRoutes = categories.map((category) => ({
    url: absoluteUrl(ROUTES.category(category.slug)),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const productRoutes = products.map((product) => ({
    url: absoluteUrl(ROUTES.product(product.slug)),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const rentalRoutes = rentalProducts.map((product) => ({
    url: absoluteUrl(ROUTES.rentalDetail(product.slug)),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...rentalRoutes];
}
