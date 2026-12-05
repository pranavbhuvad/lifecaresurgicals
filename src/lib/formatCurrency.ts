import { CURRENCY_CODE, CURRENCY_LOCALE } from "./constants";
import { isPriceAvailable, paiseToRupees } from "./pricing";

const inrFormatter = new Intl.NumberFormat(CURRENCY_LOCALE, {
  style: "currency",
  currency: CURRENCY_CODE,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrencyFromPaise(
  amountInPaise: number | null | undefined,
  fallback = "Price on Request"
): string {
  if (!isPriceAvailable(amountInPaise)) {
    return fallback;
  }

  return inrFormatter.format(paiseToRupees(amountInPaise));
}
