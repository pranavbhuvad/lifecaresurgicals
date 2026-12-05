"use client";

import Link from "next/link";
import { PackageSearch, Trash2 } from "lucide-react";
import { ProductQuantity } from "@/components/products/ProductQuantity/ProductQuantity";
import { assetUrl, ROUTES } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { calculateLineTotalInPaise, isPriceAvailable } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import type { CartItem as CartItemType } from "@/types/cart";
import styles from "./CartItem.module.css";

export interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  className?: string;
}

export function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
  className,
}: CartItemProps) {
  const hasPrice = isPriceAvailable(item.unitPriceInPaise);
  const lineTotalInPaise = calculateLineTotalInPaise(
    item.unitPriceInPaise,
    item.quantity
  );

  return (
    <article className={cn(styles.card, className)}>
      <Link href={ROUTES.product(item.slug)} className={styles.thumbLink}>
        {item.imageUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={assetUrl(item.imageUrl)}
            alt={item.name}
            className={styles.thumb}
            loading="lazy"
          />
        ) : (
          <div className={styles.thumbPlaceholder} aria-hidden="true">
            <PackageSearch size={22} />
          </div>
        )}
      </Link>

      <div className={styles.details}>
        <div className={styles.topRow}>
          <div>
            <Link href={ROUTES.product(item.slug)} className={styles.nameLink}>
              <h3 className={styles.name}>{item.name}</h3>
            </Link>
            {item.sku ? (
              <span className={styles.sku}>SKU: {item.sku}</span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.productId)}
            className={styles.removeBtn}
            aria-label={`Remove ${item.name} from cart`}
          >
            <Trash2 size={16} aria-hidden="true" />
            <span>Remove</span>
          </button>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.priceCol}>
            <span className={styles.label}>Unit Price</span>
            {hasPrice ? (
              <span className={styles.unitPrice}>
                {formatCurrencyFromPaise(item.unitPriceInPaise)}
              </span>
            ) : (
              <span className={styles.enquiryBadge}>Enquire for Price</span>
            )}
          </div>

          <div className={styles.qtyCol}>
            <span className={styles.label}>Quantity</span>
            <ProductQuantity
              value={item.quantity}
              min={item.minOrderQuantity}
              onChange={(qty) => onUpdateQuantity(item.productId, qty)}
            />
          </div>

          <div className={styles.subtotalCol}>
            <span className={styles.label}>Line Subtotal</span>
            {hasPrice ? (
              <span className={styles.lineTotal}>
                {formatCurrencyFromPaise(lineTotalInPaise)}
              </span>
            ) : (
              <span className={styles.enquiryText}>Price on Request</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
