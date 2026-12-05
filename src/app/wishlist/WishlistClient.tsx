"use client";

import { useMemo } from "react";
import { Heart, Trash2 } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { EmptyState } from "@/components/common/EmptyState/EmptyState";
import { ProductGrid } from "@/components/products/ProductGrid/ProductGrid";
import { useWishlist } from "@/hooks/useWishlist";
import { ROUTES } from "@/lib/constants";
import type { Product } from "@/types/product";
import styles from "./wishlist.module.css";

export interface WishlistClientProps {
  allProducts: Product[];
  brandNamesById: Record<string, string>;
}

export function WishlistClient({
  allProducts,
  brandNamesById,
}: WishlistClientProps) {
  const { isHydrated, productIds, clearWishlist } = useWishlist();

  const savedProducts = useMemo(() => {
    const idSet = new Set(productIds);
    return allProducts.filter((product) => idSet.has(product.id));
  }, [allProducts, productIds]);

  if (!isHydrated) {
    return <p className={styles.loading}>Loading wishlist...</p>;
  }

  if (savedProducts.length === 0) {
    return (
      <EmptyState
        title="Your Wishlist is Empty"
        description="Save surgical, orthopedic, or mobility products to your wishlist while browsing to compare and order later."
        icon={<Heart size={28} />}
        action={
          <Button href={ROUTES.shop} variant="primary" size="lg">
            Browse Products
          </Button>
        }
      />
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.topBar}>
        <span className={styles.count}>
          {savedProducts.length} saved{" "}
          {savedProducts.length === 1 ? "product" : "products"}
        </span>
        <button
          type="button"
          onClick={clearWishlist}
          className={styles.clearBtn}
        >
          <Trash2 size={15} aria-hidden="true" />
          <span>Clear Wishlist</span>
        </button>
      </div>

      <ProductGrid
        products={savedProducts}
        brandNamesById={brandNamesById}
      />
    </div>
  );
}
