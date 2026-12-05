"use client";

import Link from "next/link";
import { CalendarClock, Heart, PackageSearch, ShoppingBag } from "lucide-react";
import { cartService } from "@/features/cart/cart.service";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { assetUrl, ROUTES } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { isPriceAvailable } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { getProductCommercialMode } from "@/services/products.service";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

export interface ProductCardProps {
  product: Product;
  brandName?: string;
  className?: string;
}

export function ProductCard({
  product,
  brandName,
  className,
}: ProductCardProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();

  const wishlisted = isInWishlist(product.id);
  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0];

  const mode = getProductCommercialMode(product);
  const buyEnabled = mode === "BUY" || mode === "BOTH";
  const rentEnabled =
    (mode === "RENT" || mode === "BOTH") && product.rentalEnabled === true;

  const hasBuyPrice = isPriceAvailable(product.priceInPaise);
  const buyPriceLabel = formatCurrencyFromPaise(
    product.priceInPaise,
    "Enquire for Price"
  );
  const showMrp =
    hasBuyPrice &&
    product.mrpInPaise !== null &&
    product.mrpInPaise > (product.priceInPaise as number);

  const hasRentalPrice = isPriceAvailable(product.rentalPriceInPaise);
  const rentalUnitLabel = (product.rentalPriceUnit ?? "MONTH").toLowerCase();

  return (
    <article className={cn(styles.card, className)}>
      <div className={styles.media}>
        <Link
          href={
            mode === "RENT"
              ? ROUTES.rentalDetail(product.slug)
              : ROUTES.product(product.slug)
          }
          className={styles.imageLink}
        >
          {primaryImage?.url ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={assetUrl(primaryImage.url)}
              alt={primaryImage.alt || product.name}
              className={styles.image}
              loading="lazy"
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <PackageSearch size={28} aria-hidden="true" />
              <span>{product.name}</span>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={() => toggleItem(product.id)}
          className={cn(styles.wishlistBtn, wishlisted && styles.wishlisted)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
        >
          <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className={styles.body}>
        <div className={styles.metaRow}>
          {brandName ? <span className={styles.brand}>{brandName}</span> : null}
          {product.sku ? <span className={styles.sku}>SKU: {product.sku}</span> : null}
        </div>

        <Link
          href={
            mode === "RENT"
              ? ROUTES.rentalDetail(product.slug)
              : ROUTES.product(product.slug)
          }
          className={styles.titleLink}
        >
          <h3 className={styles.title}>{product.name}</h3>
        </Link>

        {buyEnabled ? (
          <div className={styles.priceRow}>
            <span className={cn(styles.price, !hasBuyPrice && styles.priceEnquiry)}>
              {buyPriceLabel}
            </span>
            {showMrp ? (
              <span className={styles.mrp}>
                {formatCurrencyFromPaise(product.mrpInPaise)}
              </span>
            ) : null}
          </div>
        ) : null}

        {rentEnabled ? (
          <div className={styles.rentalRow}>
            <CalendarClock size={14} aria-hidden="true" />
            <span>
              {hasRentalPrice
                ? `Rent: ${formatCurrencyFromPaise(product.rentalPriceInPaise)} / ${rentalUnitLabel}`
                : "Enquire for Rental"}
            </span>
          </div>
        ) : null}

        <div className={styles.actions}>
          <Link
            href={
              mode === "RENT"
                ? ROUTES.rentalDetail(product.slug)
                : ROUTES.product(product.slug)
            }
            className={styles.detailsBtn}
          >
            View Details
          </Link>

          {buyEnabled ? (
            <button
              type="button"
              onClick={() => addItem(cartService.toCartItem(product))}
              className={hasBuyPrice ? styles.cartBtn : styles.enquireBtn}
            >
              <ShoppingBag size={15} aria-hidden="true" />
              <span>{hasBuyPrice ? "Add to Cart" : "Add to Enquiry"}</span>
            </button>
          ) : rentEnabled ? (
            <Link
              href={ROUTES.rentalDetail(product.slug)}
              className={styles.rentBtn}
            >
              <CalendarClock size={15} aria-hidden="true" />
              <span>Rent</span>
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
