"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { useWishlistStore } from "@/stores/wishlist.store";

const emptySubscribe = () => () => {};

export function useWishlist() {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const rawProductIds = useWishlistStore((state) => state.productIds);
  const addItem = useWishlistStore((state) => state.addItem);
  const removeItem = useWishlistStore((state) => state.removeItem);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);

  const productIds = useMemo(
    () => (isHydrated ? rawProductIds : []),
    [isHydrated, rawProductIds]
  );

  const isInWishlist = useCallback(
    (productId: string) => productIds.includes(productId),
    [productIds]
  );

  return {
    isHydrated,
    productIds,
    count: productIds.length,
    isInWishlist,
    addItem,
    removeItem,
    toggleItem,
    clearWishlist,
  };
}
