import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, CheckoutDraft, RentalCartItem } from "@/types/cart";

export const EMPTY_CHECKOUT_DRAFT: CheckoutDraft = {
  fullName: "",
  phone: "",
  email: "",
  organizationName: "",
  gstNumber: "",
  addressLine1: "",
  city: "",
  state: "",
  postalCode: "",
  deliveryInstructions: "",
  notes: "",
};

export interface CartStoreState {
  items: CartItem[];
  rentalItems: RentalCartItem[];
  checkoutDraft: CheckoutDraft;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setItems: (items: CartItem[]) => void;
  clearCart: () => void;
  addRentalItem: (item: RentalCartItem) => void;
  removeRentalItem: (productId: string) => void;
  updateRentalQuantity: (productId: string, quantity: number) => void;
  updateRentalDuration: (productId: string, duration: number) => void;
  clearRentalCart: () => void;
  setCheckoutDraft: (draft: Partial<CheckoutDraft>) => void;
  resetCheckoutDraft: () => void;
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set) => ({
      items: [],
      rentalItems: [],
      checkoutDraft: EMPTY_CHECKOUT_DRAFT,
      addItem: (item) =>
        set((state) => {
          const safeMin = Math.max(1, Math.floor(item.minOrderQuantity || 1));
          const safeQty = Math.max(
            safeMin,
            Math.floor(item.quantity || safeMin)
          );
          const existing = state.items.find(
            (entry) => entry.productId === item.productId
          );

          if (existing) {
            return {
              items: state.items.map((entry) =>
                entry.productId === item.productId
                  ? { ...entry, quantity: entry.quantity + safeQty }
                  : entry
              ),
            };
          }

          return {
            items: [
              ...state.items,
              { ...item, minOrderQuantity: safeMin, quantity: safeQty },
            ],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((entry) => entry.productId !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((entry) => {
            if (entry.productId !== productId) {
              return entry;
            }
            const safeMin = Math.max(1, entry.minOrderQuantity || 1);
            const parsed = Number.isFinite(quantity)
              ? Math.floor(quantity)
              : safeMin;
            return {
              ...entry,
              quantity: Math.max(safeMin, parsed),
            };
          }),
        })),
      setItems: (items) => set({ items }),
      clearCart: () => set({ items: [] }),

      addRentalItem: (item) =>
        set((state) => {
          const safeQty = Math.max(1, Math.floor(item.quantity || 1));
          const existing = state.rentalItems.find(
            (entry) => entry.productId === item.productId
          );

          if (existing) {
            return {
              rentalItems: state.rentalItems.map((entry) =>
                entry.productId === item.productId
                  ? {
                      ...entry,
                      quantity: entry.quantity + safeQty,
                      duration: item.duration,
                    }
                  : entry
              ),
            };
          }

          return {
            rentalItems: [...state.rentalItems, { ...item, quantity: safeQty }],
          };
        }),
      removeRentalItem: (productId) =>
        set((state) => ({
          rentalItems: state.rentalItems.filter(
            (entry) => entry.productId !== productId
          ),
        })),
      updateRentalQuantity: (productId, quantity) =>
        set((state) => ({
          rentalItems: state.rentalItems.map((entry) =>
            entry.productId === productId
              ? {
                  ...entry,
                  quantity: Math.max(
                    1,
                    Number.isFinite(quantity) ? Math.floor(quantity) : 1
                  ),
                }
              : entry
          ),
        })),
      updateRentalDuration: (productId, duration) =>
        set((state) => ({
          rentalItems: state.rentalItems.map((entry) => {
            if (entry.productId !== productId) {
              return entry;
            }
            const minDur = Math.max(1, entry.minimumDuration || 1);
            const maxDur = entry.maximumDuration;
            const parsed = Number.isFinite(duration)
              ? Math.floor(duration)
              : minDur;
            const clamped =
              maxDur !== null
                ? Math.min(maxDur, Math.max(minDur, parsed))
                : Math.max(minDur, parsed);
            return {
              ...entry,
              duration: clamped,
            };
          }),
        })),
      clearRentalCart: () => set({ rentalItems: [] }),

      setCheckoutDraft: (draft) =>
        set((state) => ({
          checkoutDraft: { ...state.checkoutDraft, ...draft },
        })),
      resetCheckoutDraft: () => set({ checkoutDraft: EMPTY_CHECKOUT_DRAFT }),
    }),
    {
      name: "lifecare-cart-storage",
    }
  )
);
