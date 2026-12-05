import { PAISE_PER_RUPEE } from "./constants";

export function isPriceAvailable(
  priceInPaise: number | null | undefined
): priceInPaise is number {
  return typeof priceInPaise === "number" && Number.isInteger(priceInPaise) && priceInPaise >= 0;
}

export function calculateLineTotalInPaise(
  unitPriceInPaise: number | null,
  quantity: number
): number | null {
  if (!isPriceAvailable(unitPriceInPaise)) {
    return null;
  }

  const safeQuantity = Math.max(0, Math.floor(quantity));
  return unitPriceInPaise * safeQuantity;
}

export function paiseToRupees(amountInPaise: number): number {
  return amountInPaise / PAISE_PER_RUPEE;
}
