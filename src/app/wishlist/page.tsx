import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { ROUTES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { brandsService } from "@/services/brands.service";
import { productsService } from "@/services/products.service";
import { WishlistClient } from "./WishlistClient";
import styles from "./wishlist.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Wishlist | LifeCare Surgicals",
  description:
    "View and manage your saved surgical and healthcare products at LifeCare Surgicals.",
  path: ROUTES.wishlist,
  noIndex: true,
});

export default async function WishlistPage() {
  const [products, brands] = await Promise.all([
    productsService.getAll(),
    brandsService.getAll(),
  ]);

  const brandNamesById = Object.fromEntries(
    brands.map((brand) => [brand.id, brand.name])
  );

  return (
    <div className={styles.page}>
      <div className="container">
        <Breadcrumb
          items={[{ label: "Home", href: ROUTES.home }, { label: "Wishlist" }]}
        />

        <header className={styles.header}>
          <span className={styles.eyebrow}>Saved Items</span>
          <h1 className={styles.title}>Your Wishlist</h1>
        </header>

        <WishlistClient
          allProducts={products}
          brandNamesById={brandNamesById}
        />
      </div>
    </div>
  );
}
