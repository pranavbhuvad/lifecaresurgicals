import { calculateLineTotalInPaise, isPriceAvailable } from "@/lib/pricing";
import type {
  CartItem,
  CartMode,
  CartSummary,
  RentalCartItem,
  RentalCartSummary,
} from "@/types/cart";

export function calculateCartSummary(items: CartItem[]): CartSummary {
  const pricedItems: CartItem[] = [];
  const enquiryItems: CartItem[] = [];
  let totalQuantity = 0;
  let knownSubtotalInPaise = 0;

  for (const item of items) {
    const safeQuantity = Math.max(1, Math.floor(item.quantity || 1));
    totalQuantity += safeQuantity;

    if (isPriceAvailable(item.unitPriceInPaise)) {
      pricedItems.push(item);
      const lineTotal = calculateLineTotalInPaise(
        item.unitPriceInPaise,
        safeQuantity
      );
      knownSubtotalInPaise += lineTotal ?? 0;
    } else {
      enquiryItems.push(item);
    }
  }

  const hasPricedItems = pricedItems.length > 0;
  const hasUnpricedItems = enquiryItems.length > 0;

  let cartMode: CartMode = "EMPTY";
  if (hasPricedItems && hasUnpricedItems) {
    cartMode = "MIXED";
  } else if (hasPricedItems) {
    cartMode = "PRICED_ONLY";
  } else if (hasUnpricedItems) {
    cartMode = "UNPRICED_ONLY";
  }

  return {
    pricedItems,
    enquiryItems,
    totalItems: items.length,
    totalQuantity,
    knownSubtotalInPaise,
    enquiryItemCount: enquiryItems.length,
    hasPricedItems,
    hasUnpricedItems,
    cartMode,
  };
}

export function calculateRentalCartSummary(
  rentalItems: RentalCartItem[]
): RentalCartSummary {
  let totalQuantity = 0;
  let estimatedTotal = 0;
  let depositTotal = 0;
  let hasUnpricedRentals = false;
  let hasAnyDeposit = false;

  for (const item of rentalItems) {
    const safeQty = Math.max(1, Math.floor(item.quantity || 1));
    const safeDuration = Math.max(1, Math.floor(item.duration || 1));
    totalQuantity += safeQty;

    if (isPriceAvailable(item.rentalPriceInPaise)) {
      estimatedTotal += item.rentalPriceInPaise * safeQty * safeDuration;
    } else {
      hasUnpricedRentals = true;
    }

    if (isPriceAvailable(item.refundableDepositInPaise)) {
      hasAnyDeposit = true;
      depositTotal += item.refundableDepositInPaise * safeQty;
    }
  }

  return {
    items: rentalItems,
    totalItems: rentalItems.length,
    totalQuantity,
    estimatedRentalTotalInPaise:
      rentalItems.length > 0 && !hasUnpricedRentals ? estimatedTotal : null,
    totalDepositInPaise: hasAnyDeposit ? depositTotal : null,
    hasUnpricedRentals,
  };
}
