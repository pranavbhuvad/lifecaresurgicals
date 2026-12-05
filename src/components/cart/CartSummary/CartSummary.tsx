import { ArrowRight, Info } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { ROUTES } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { cn } from "@/lib/utils";
import type { CartSummary } from "@/types/cart";
import styles from "./CartSummary.module.css";

export interface CartSummaryProps {
  summary: CartSummary;
  className?: string;
}

export function CartSummary({ summary, className }: CartSummaryProps) {
  return (
    <aside className={cn(styles.card, className)} aria-label="Cart summary">
      <h2 className={styles.title}>Cart Summary</h2>

      <div className={styles.rows}>
        <div className={styles.row}>
          <span>Total Items</span>
          <strong>{summary.totalItems}</strong>
        </div>

        <div className={styles.row}>
          <span>Total Quantity</span>
          <strong>{summary.totalQuantity}</strong>
        </div>

        {summary.hasPricedItems ? (
          <div className={styles.row}>
            <span>Priced Products Subtotal</span>
            <strong className={styles.subtotalValue}>
              {formatCurrencyFromPaise(summary.knownSubtotalInPaise)}
            </strong>
          </div>
        ) : null}

        {summary.hasUnpricedItems ? (
          <div className={styles.row}>
            <span>Enquiry-Only Products</span>
            <strong>{summary.enquiryItemCount} (Price on Request)</strong>
          </div>
        ) : null}

        <div className={styles.row}>
          <span>Delivery Charges</span>
          <span>To Be Confirmed</span>
        </div>
      </div>

      <div className={styles.notice}>
        <Info size={16} className={styles.noticeIcon} aria-hidden="true" />
        <p className={styles.noticeText}>
          {summary.hasUnpricedItems
            ? "Enquiry-only product prices and delivery charges will be confirmed by LifeCare Surgicals."
            : "Delivery charges will be confirmed by LifeCare Surgicals."}
        </p>
      </div>

      <div className={styles.actions}>
        <Button href={ROUTES.checkout} variant="primary" size="lg">
          <span>Proceed to Checkout</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Button>

        <Button href={ROUTES.shop} variant="outline" size="md">
          Continue Shopping
        </Button>
      </div>
    </aside>
  );
}
