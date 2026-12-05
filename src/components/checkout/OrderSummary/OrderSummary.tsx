import { Info, PackageSearch } from "lucide-react";
import { assetUrl } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { calculateLineTotalInPaise, isPriceAvailable } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { CartSummary, RentalCartSummary } from "@/types/cart";
import styles from "./OrderSummary.module.css";

export interface OrderSummaryProps {
  summary: CartSummary;
  rentalSummary?: RentalCartSummary;
  className?: string;
}

export function OrderSummary({
  summary,
  rentalSummary,
  className,
}: OrderSummaryProps) {
  return (
    <aside className={cn(styles.card, className)} aria-label="Order summary">
      <h2 className={styles.title}>Order Summary</h2>

      {summary.hasPricedItems ? (
        <div className={styles.section}>
          {summary.cartMode === "MIXED" ? (
            <h3 className={styles.sectionLabel}>Priced Products</h3>
          ) : null}
          <ul className={styles.itemList}>
            {summary.pricedItems.map((item) => {
              const lineTotal = calculateLineTotalInPaise(
                item.unitPriceInPaise,
                item.quantity
              );
              return (
                <li key={item.productId} className={styles.itemRow}>
                  <div className={styles.thumbBox}>
                    {item.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={assetUrl(item.imageUrl)}
                        alt={item.name}
                        className={styles.thumb}
                      />
                    ) : (
                      <PackageSearch size={16} aria-hidden="true" />
                    )}
                  </div>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.itemMeta}>
                      {item.sku ? `SKU: ${item.sku} · ` : ""}
                      Qty: {item.quantity} ×{" "}
                      {formatCurrencyFromPaise(item.unitPriceInPaise)}
                    </span>
                  </div>
                  <span className={styles.itemPrice}>
                    {formatCurrencyFromPaise(lineTotal)}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {summary.hasUnpricedItems ? (
        <div className={styles.section}>
          <h3 className={styles.sectionLabel}>
            Enquiry-Only Products ({summary.enquiryItemCount})
          </h3>
          <ul className={styles.itemList}>
            {summary.enquiryItems.map((item) => (
              <li key={item.productId} className={styles.itemRow}>
                <div className={styles.thumbBox}>
                  {item.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={assetUrl(item.imageUrl)}
                      alt={item.name}
                      className={styles.thumb}
                    />
                  ) : (
                    <PackageSearch size={16} aria-hidden="true" />
                  )}
                </div>
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.name}</span>
                  <span className={styles.itemMeta}>
                    {item.sku ? `SKU: ${item.sku} · ` : ""}
                    Qty: {item.quantity}
                  </span>
                </div>
                <span className={styles.enquiryPrice}>
                  {isPriceAvailable(item.unitPriceInPaise)
                    ? formatCurrencyFromPaise(item.unitPriceInPaise)
                    : "Price on Request"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {rentalSummary && rentalSummary.totalItems > 0 ? (
        <div className={styles.section}>
          <h3 className={styles.sectionLabel}>
            Rental Enquiries ({rentalSummary.totalItems})
          </h3>
          <ul className={styles.itemList}>
            {rentalSummary.items.map((item) => (
              <li key={item.productId} className={styles.itemRow}>
                <div className={styles.thumbBox}>
                  {item.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={assetUrl(item.imageUrl)}
                      alt={item.name}
                      className={styles.thumb}
                    />
                  ) : (
                    <PackageSearch size={16} aria-hidden="true" />
                  )}
                </div>
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.name}</span>
                  <span className={styles.itemMeta}>
                    Qty: {item.quantity} · {item.duration}{" "}
                    {item.durationUnit.toLowerCase()}(s)
                  </span>
                </div>
                <span className={styles.enquiryPrice}>
                  {isPriceAvailable(item.rentalPriceInPaise)
                    ? `${formatCurrencyFromPaise(item.rentalPriceInPaise)}/${item.durationUnit.toLowerCase()}`
                    : "Enquire for Rental"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className={styles.totals}>
        {summary.hasPricedItems ? (
          <div className={styles.totalRow}>
            <span>Priced Products Subtotal</span>
            <strong className={styles.subtotalValue}>
              {formatCurrencyFromPaise(summary.knownSubtotalInPaise)}
            </strong>
          </div>
        ) : null}

        <div className={styles.totalRow}>
          <span>Delivery Charges</span>
          <span>To Be Confirmed</span>
        </div>
      </div>

      <div className={styles.notice}>
        <Info size={16} className={styles.noticeIcon} aria-hidden="true" />
        <div className={styles.noticeBody}>
          <p>Delivery charges will be confirmed by LifeCare Surgicals.</p>
          {summary.hasUnpricedItems ? (
            <p>
              Some products require price confirmation. The final order amount
              will be confirmed by LifeCare Surgicals.
            </p>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
