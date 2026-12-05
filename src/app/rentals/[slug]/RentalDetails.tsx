"use client";

import { useState } from "react";
import { CalendarClock, MessageCircle } from "lucide-react";
import { ProductGallery } from "@/components/products/ProductGallery/ProductGallery";
import { ProductQuantity } from "@/components/products/ProductQuantity/ProductQuantity";
import { cartService } from "@/features/cart/cart.service";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import { useCart } from "@/hooks/useCart";
import { ROUTES } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { isPriceAvailable } from "@/lib/pricing";
import type { Product } from "@/types/product";
import styles from "./rentalDetail.module.css";

export interface RentalDetailsProps {
  product: Product;
  brandName?: string;
}

export function RentalDetails({ product, brandName }: RentalDetailsProps) {
  const minDur = Math.max(1, product.minimumRentalDuration ?? 1);
  const maxDur = product.maximumRentalDuration ?? null;
  const [quantity, setQuantity] = useState(1);
  const [duration, setDuration] = useState(minDur);
  const { addRentalItem } = useCart();

  const hasRentalPrice = isPriceAvailable(product.rentalPriceInPaise);
  const hasDeposit = isPriceAvailable(product.refundableDepositInPaise);
  const unitLabel = (product.rentalPriceUnit ?? "MONTH").toLowerCase();

  const directWhatsAppUrl = whatsappService.buildChatUrl(
    `Hello LifeCare Surgicals, I would like to enquire about renting ${product.name}${
      product.sku ? ` (SKU: ${product.sku})` : ""
    } for ${duration} ${unitLabel}(s) (Qty: ${quantity}). Link: ${ROUTES.rentalDetail(
      product.slug
    )}`
  );

  return (
    <div className={styles.grid}>
      <ProductGallery
        images={
          product.rentalImage
            ? [
                {
                  id: "rental-img",
                  url: product.rentalImage,
                  alt: product.name,
                  isPrimary: true,
                },
              ]
            : product.images
        }
        productName={product.name}
      />

      <div className={styles.infoCol}>
        <div className={styles.meta}>
          {brandName ? <span className={styles.brand}>{brandName}</span> : null}
          {product.sku ? (
            <span className={styles.sku}>SKU: {product.sku}</span>
          ) : null}
        </div>

        <h1 className={styles.title}>{product.name}</h1>

        <div className={styles.rateBox}>
          <span className={styles.rateLabel}>Rental Rate</span>
          <strong className={styles.rateValue}>
            {hasRentalPrice
              ? `${formatCurrencyFromPaise(product.rentalPriceInPaise)} / ${unitLabel}`
              : "Enquire for Rental"}
          </strong>
        </div>

        <dl className={styles.specList}>
          <div className={styles.specRow}>
            <dt>Minimum Duration</dt>
            <dd>
              {minDur} {unitLabel}(s)
            </dd>
          </div>
          {maxDur !== null ? (
            <div className={styles.specRow}>
              <dt>Maximum Duration</dt>
              <dd>
                {maxDur} {unitLabel}(s)
              </dd>
            </div>
          ) : null}
          {hasDeposit ? (
            <div className={styles.specRow}>
              <dt>Refundable Deposit</dt>
              <dd>{formatCurrencyFromPaise(product.refundableDepositInPaise)}</dd>
            </div>
          ) : null}
        </dl>

        {product.rentalTerms ? (
          <p className={styles.terms}>{product.rentalTerms}</p>
        ) : null}

        <div className={styles.controls}>
          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>Quantity</span>
            <ProductQuantity value={quantity} min={1} onChange={setQuantity} />
          </div>

          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>
              Duration ({unitLabel}s)
            </span>
            <ProductQuantity
              value={duration}
              min={minDur}
              max={maxDur ?? 365}
              onChange={setDuration}
            />
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={() =>
              addRentalItem(
                cartService.toRentalCartItem(product, quantity, duration)
              )
            }
            className={styles.addBtn}
          >
            <CalendarClock size={18} aria-hidden="true" />
            <span>Add to Rental Enquiry</span>
          </button>

          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
