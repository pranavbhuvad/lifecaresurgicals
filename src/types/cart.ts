import type { RentalPriceUnit } from "./product";

export interface CartItem {
  productId: string;
  sku: string;
  slug: string;
  name: string;
  imageUrl: string;
  unit: string;
  /** Unit selling price in integer INR paise; null when price is unavailable. */
  unitPriceInPaise: number | null;
  quantity: number;
  minOrderQuantity: number;
}

export interface RentalCartItem {
  productId: string;
  sku: string;
  slug: string;
  name: string;
  imageUrl: string;
  quantity: number;
  duration: number;
  durationUnit: RentalPriceUnit;
  /** Rental rate per unit duration in integer INR paise; null if unconfigured. */
  rentalPriceInPaise: number | null;
  refundableDepositInPaise: number | null;
  minimumDuration: number;
  maximumDuration: number | null;
}

export type CartMode = "EMPTY" | "PRICED_ONLY" | "UNPRICED_ONLY" | "MIXED";

export interface CartSummary {
  pricedItems: CartItem[];
  enquiryItems: CartItem[];
  totalItems: number;
  totalQuantity: number;
  /** Subtotal in integer INR paise for items with known prices. */
  knownSubtotalInPaise: number;
  enquiryItemCount: number;
  hasPricedItems: boolean;
  hasUnpricedItems: boolean;
  cartMode: CartMode;
}

export interface RentalCartSummary {
  items: RentalCartItem[];
  totalItems: number;
  totalQuantity: number;
  /** Estimated rental total in paise; null if any rental item lacks verified pricing. */
  estimatedRentalTotalInPaise: number | null;
  /** Total refundable deposit in paise if configured across items. */
  totalDepositInPaise: number | null;
  hasUnpricedRentals: boolean;
}

export interface CheckoutDraft {
  fullName: string;
  phone: string;
  email: string;
  organizationName: string;
  gstNumber: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  deliveryInstructions: string;
  notes: string;
}
