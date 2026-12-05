"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CartSummary } from "@/types/cart";
import { CartItem } from "../CartItem/CartItem";
import styles from "./CartList.module.css";

export interface CartListProps {
  summary: CartSummary;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  className?: string;
}

export function CartList({
  summary,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  className,
}: CartListProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <div className={cn(styles.root, className)}>
      <div className={styles.headerBar}>
        <span className={styles.count}>
          {summary.totalItems} {summary.totalItems === 1 ? "product" : "products"} (
          {summary.totalQuantity} {summary.totalQuantity === 1 ? "unit" : "units"})
        </span>

        {!confirmClear ? (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className={styles.clearBtn}
          >
            <Trash2 size={15} aria-hidden="true" />
            <span>Clear Cart</span>
          </button>
        ) : (
          <div className={styles.confirmGroup}>
            <span className={styles.confirmLabel}>Clear all items?</span>
            <button
              type="button"
              onClick={() => {
                onClearCart();
                setConfirmClear(false);
              }}
              className={styles.confirmYes}
            >
              Confirm Clear
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className={styles.confirmNo}
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {summary.hasPricedItems ? (
        <section className={styles.group} aria-label="Priced products">
          {summary.cartMode === "MIXED" ? (
            <h2 className={styles.groupHeading}>Priced Products</h2>
          ) : null}
          <div className={styles.list}>
            {summary.pricedItems.map((item) => (
              <CartItem
                key={item.productId}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemoveItem}
              />
            ))}
          </div>
        </section>
      ) : null}

      {summary.hasUnpricedItems ? (
        <section
          className={styles.group}
          aria-label="Enquiry-only products"
        >
          <div className={styles.enquiryHeader}>
            <h2 className={styles.groupHeading}>
              Enquiry-Only Products (Price on Request)
            </h2>
            <p className={styles.enquiryNote}>
              These items do not have an online unit price and are excluded from
              numerical totals. LifeCare Surgicals will confirm their pricing on
              WhatsApp.
            </p>
          </div>
          <div className={styles.list}>
            {summary.enquiryItems.map((item) => (
              <CartItem
                key={item.productId}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemoveItem}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
