"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarClock, Heart, MessageCircle, ShoppingBag } from "lucide-react";
import { cartService } from "@/features/cart/cart.service";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { ROUTES } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { isPriceAvailable } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { getProductCommercialMode } from "@/services/products.service";
import type { Product } from "@/types/product";
import { ProductGallery } from "../ProductGallery/ProductGallery";
import { ProductQuantity } from "../ProductQuantity/ProductQuantity";
import { ProductSpecifications } from "../ProductSpecifications/ProductSpecifications";
import styles from "./ProductDetails.module.css";

export interface ProductDetailsProps {
  product: Product;
  brandName?: string;
  categoryName?: string;
  categorySlug?: string;
  fallbackDescription?: string;
  className?: string;
}

export function ProductDetails({
  product,
  brandName,
  categoryName,
  categorySlug,
  fallbackDescription,
  className,
}: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(
    Math.max(1, product.minOrderQuantity)
  );
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();

  const wishlisted = isInWishlist(product.id);
  const mode = getProductCommercialMode(product);
  const buyEnabled = mode === "BUY" || mode === "BOTH";
  const rentEnabled =
    (mode === "RENT" || mode === "BOTH") && product.rentalEnabled === true;

  const hasPrice = isPriceAvailable(product.priceInPaise);
  const priceLabel = formatCurrencyFromPaise(
    product.priceInPaise,
    "Enquire for Price"
  );
  const showMrp =
    hasPrice &&
    product.mrpInPaise !== null &&
    product.mrpInPaise > (product.priceInPaise as number);

  const hasRentalPrice = isPriceAvailable(product.rentalPriceInPaise);
  const rentalUnitLabel = (product.rentalPriceUnit ?? "MONTH").toLowerCase();

  const whatsappHref = whatsappService.buildProductEnquiryUrl({
    productName: product.name,
    sku: product.sku || undefined,
    productUrl: ROUTES.product(product.slug),
  });

  return (
    <div className={cn(styles.grid, className)}>
      <ProductGallery images={product.images} productName={product.name} />

      <div className={styles.infoCol}>
        <div className={styles.meta}>
          {brandName ? <span className={styles.brand}>{brandName}</span> : null}
          {product.sku ? (
            <span className={styles.sku}>SKU: {product.sku}</span>
          ) : null}
          {categoryName && categorySlug ? (
            <Link
              href={ROUTES.category(categorySlug)}
              className={styles.categoryLink}
            >
              {categoryName}
            </Link>
          ) : null}
        </div>

        <h1 className={styles.title}>{product.name}</h1>

        {buyEnabled ? (
          <div className={styles.priceBlock}>
            <span className={cn(styles.price, !hasPrice && styles.priceEnquiry)}>
              {priceLabel}
            </span>
            {showMrp ? (
              <span className={styles.mrp}>
                {formatCurrencyFromPaise(product.mrpInPaise)}
              </span>
            ) : null}
            {hasPrice && product.unit ? (
              <span className={styles.unit}>/ {product.unit}</span>
            ) : null}
          </div>
        ) : null}

        {rentEnabled ? (
          <div className={styles.rentalBox}>
            <CalendarClock size={18} aria-hidden="true" />
            <div>
              <strong>
                {hasRentalPrice
                  ? `Rental: ${formatCurrencyFromPaise(product.rentalPriceInPaise)} / ${rentalUnitLabel}`
                  : "Available on Rent — Enquire for Rental"}
              </strong>
              <Link
                href={ROUTES.rentalDetail(product.slug)}
                className={styles.rentalLink}
              >
                View Rental Options &amp; Duration
              </Link>
            </div>
          </div>
        ) : null}

        {product.description ? (
          <p className={styles.description}>{product.description}</p>
        ) : product.shortDescription ? (
          <p className={styles.description}>{product.shortDescription}</p>
        ) : fallbackDescription ? (
          <p className={styles.description}>{fallbackDescription}</p>
        ) : null}

        <div className={styles.controlsRow}>
          <ProductQuantity
            value={quantity}
            min={product.minOrderQuantity}
            onChange={setQuantity}
          />
          <button
            type="button"
            onClick={() => addItem(cartService.toCartItem(product, quantity))}
            className={styles.addBtn}
          >
            <ShoppingBag size={17} aria-hidden="true" />
            <span>{hasPrice ? "Add to Cart" : "Add to Enquiry Cart"}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleItem(product.id)}
            className={cn(styles.wishlistBtn, wishlisted && styles.wishlisted)}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wishlisted}
          >
            <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
            <span>{wishlisted ? "Saved" : "Wishlist"}</span>
          </button>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsappBtn}
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>

        <ProductSpecifications specifications={product.specifications} />
      </div>
    </div>
  );
}
