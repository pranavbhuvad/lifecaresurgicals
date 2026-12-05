"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  calculateCartSummary,
  calculateRentalCartSummary,
} from "@/features/cart/cart.utils";
import { useCartStore } from "@/stores/cart.store";

const emptySubscribe = () => () => {};

export function useCart() {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const rawItems = useCartStore((state) => state.items);
  const rawRentalItems = useCartStore((state) => state.rentalItems);
  const checkoutDraft = useCartStore((state) => state.checkoutDraft);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const setItems = useCartStore((state) => state.setItems);
  const clearCart = useCartStore((state) => state.clearCart);

  const addRentalItem = useCartStore((state) => state.addRentalItem);
  const removeRentalItem = useCartStore((state) => state.removeRentalItem);
  const updateRentalQuantity = useCartStore(
    (state) => state.updateRentalQuantity
  );
  const updateRentalDuration = useCartStore(
    (state) => state.updateRentalDuration
  );
  const clearRentalCart = useCartStore((state) => state.clearRentalCart);

  const setCheckoutDraft = useCartStore((state) => state.setCheckoutDraft);
  const resetCheckoutDraft = useCartStore((state) => state.resetCheckoutDraft);

  const items = useMemo(
    () => (isHydrated ? rawItems : []),
    [isHydrated, rawItems]
  );

  const rentalItems = useMemo(
    () => (isHydrated ? rawRentalItems : []),
    [isHydrated, rawRentalItems]
  );

  const summary = useMemo(() => calculateCartSummary(items), [items]);
  const rentalSummary = useMemo(
    () => calculateRentalCartSummary(rentalItems),
    [rentalItems]
  );

  return {
    isHydrated,
    items,
    summary,
    rentalItems,
    rentalSummary,
    totalBagQuantity: summary.totalQuantity + rentalSummary.totalQuantity,
    checkoutDraft,
    addItem,
    removeItem,
    updateQuantity,
    setItems,
    clearCart,
    addRentalItem,
    removeRentalItem,
    updateRentalQuantity,
    updateRentalDuration,
    clearRentalCart,
    setCheckoutDraft,
    resetCheckoutDraft,
  };
}
