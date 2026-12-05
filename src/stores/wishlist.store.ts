import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WishlistStoreState {
  productIds: string[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStoreState>()(
  persist(
    (set) => ({
      productIds: [],
      addItem: (productId) =>
        set((state) =>
          state.productIds.includes(productId)
            ? state
            : { productIds: [...state.productIds, productId] }
        ),
      removeItem: (productId) =>
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        })),
      toggleItem: (productId) =>
        set((state) => ({
          productIds: state.productIds.includes(productId)
            ? state.productIds.filter((id) => id !== productId)
            : [...state.productIds, productId],
        })),
      clearWishlist: () => set({ productIds: [] }),
    }),
    {
      name: "lifecare-wishlist-storage",
    }
  )
);
