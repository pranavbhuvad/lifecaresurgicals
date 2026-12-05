"use client";

import { useState } from "react";
import { ArrowLeft, Check, Copy, Info, MessageCircle } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import {
  formatWhatsAppOrderMessage,
  formatWhatsAppRentalEnquiryMessage,
} from "@/features/whatsapp/whatsapp-message";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import { ROUTES } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { calculateLineTotalInPaise, isPriceAvailable } from "@/lib/pricing";
import type {
  CartSummary,
  CheckoutDraft,
  RentalCartSummary,
} from "@/types/cart";
import type { OrderEnquiry } from "@/types/order";
import styles from "./WhatsAppCheckout.module.css";

export interface WhatsAppCheckoutProps {
  draft: CheckoutDraft;
  summary: CartSummary;
  rentalSummary?: RentalCartSummary;
  onEditDetails: () => void;
}

export function WhatsAppCheckout({
  draft,
  summary,
  rentalSummary,
  onEditDetails,
}: WhatsAppCheckoutProps) {
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);
  const [copied, setCopied] = useState(false);

  const allItems = [...summary.pricedItems, ...summary.enquiryItems];

  const enquiry: OrderEnquiry = {
    channel: "WHATSAPP",
    status: "DRAFT",
    customer: {
      fullName: draft.fullName,
      phone: draft.phone,
      email: draft.email || undefined,
      customerType: draft.organizationName ? "HOSPITAL" : "INDIVIDUAL",
      organizationName: draft.organizationName || undefined,
      gstNumber: draft.gstNumber || undefined,
    },
    deliveryAddress: {
      addressLine1: draft.addressLine1,
      city: draft.city,
      state: draft.state,
      postalCode: draft.postalCode,
      landmark: draft.deliveryInstructions || undefined,
    },
    items: allItems.map((item) => ({
      productId: item.productId,
      sku: item.sku,
      name: item.name,
      unit: item.unit,
      quantity: item.quantity,
      unitPriceInPaise: item.unitPriceInPaise,
      lineTotalInPaise: calculateLineTotalInPaise(
        item.unitPriceInPaise,
        item.quantity
      ),
    })),
    notes: draft.notes || undefined,
    knownTotalInPaise: summary.knownSubtotalInPaise,
    hasUnpricedItems: summary.hasUnpricedItems,
  };

  const hasPurchaseItems = allItems.length > 0;
  const hasRentalItems = Boolean(rentalSummary && rentalSummary.items.length > 0);

  const formattedMessage =
    hasPurchaseItems && hasRentalItems && rentalSummary
      ? `${formatWhatsAppOrderMessage(enquiry)}\n\n---\n\n${formatWhatsAppRentalEnquiryMessage(
          draft,
          rentalSummary.items
        )}`
      : hasRentalItems && rentalSummary
      ? formatWhatsAppRentalEnquiryMessage(draft, rentalSummary.items)
      : formatWhatsAppOrderMessage(enquiry);

  const whatsappUrl = whatsappService.buildChatUrl(formattedMessage);

  function handleConfirmWhatsApp() {
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setOpenedWhatsApp(true);
  }

  async function handleCopyMessage() {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.reviewCard}>
        <h2 className={styles.heading}>Final Order Review</h2>

        <div className={styles.infoGrid}>
          <div className={styles.infoBox}>
            <h3 className={styles.subHeading}>Customer Details</h3>
            <p className={styles.line}>
              <strong>{draft.fullName}</strong>
            </p>
            <p className={styles.line}>Mobile: {draft.phone}</p>
            {draft.email ? <p className={styles.line}>Email: {draft.email}</p> : null}
            {draft.organizationName ? (
              <p className={styles.line}>Organization: {draft.organizationName}</p>
            ) : null}
            {draft.gstNumber ? (
              <p className={styles.line}>GST: {draft.gstNumber}</p>
            ) : null}
          </div>

          <div className={styles.infoBox}>
            <h3 className={styles.subHeading}>Delivery Address</h3>
            <p className={styles.line}>{draft.addressLine1}</p>
            <p className={styles.line}>
              {draft.city}, {draft.state} — {draft.postalCode}
            </p>
            {draft.deliveryInstructions ? (
              <p className={styles.line}>
                Instructions: {draft.deliveryInstructions}
              </p>
            ) : null}
          </div>
        </div>

        {hasPurchaseItems ? (
          <div className={styles.itemsBox}>
            <h3 className={styles.subHeading}>
              Selected Purchase Products ({summary.totalItems})
            </h3>
            <ul className={styles.itemList}>
              {allItems.map((item) => {
                const hasPrice = isPriceAvailable(item.unitPriceInPaise);
                const lineTotal = calculateLineTotalInPaise(
                  item.unitPriceInPaise,
                  item.quantity
                );
                return (
                  <li key={item.productId} className={styles.itemRow}>
                    <div className={styles.itemLeft}>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.itemMeta}>
                        {item.sku ? `SKU: ${item.sku} · ` : ""}Qty: {item.quantity}
                      </span>
                    </div>
                    <span className={styles.itemRight}>
                      {hasPrice
                        ? formatCurrencyFromPaise(lineTotal)
                        : "Price on Request"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        {hasRentalItems && rentalSummary ? (
          <div className={styles.itemsBox}>
            <h3 className={styles.subHeading}>
              Selected Rental Enquiries ({rentalSummary.totalItems})
            </h3>
            <ul className={styles.itemList}>
              {rentalSummary.items.map((item) => {
                const hasRate = isPriceAvailable(item.rentalPriceInPaise);
                const unitLabel = item.durationUnit.toLowerCase();
                return (
                  <li key={item.productId} className={styles.itemRow}>
                    <div className={styles.itemLeft}>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.itemMeta}>
                        {item.sku ? `SKU: ${item.sku} · ` : ""}Qty:{" "}
                        {item.quantity} · {item.duration} {unitLabel}(s)
                      </span>
                    </div>
                    <span className={styles.itemRight}>
                      {hasRate
                        ? `${formatCurrencyFromPaise(item.rentalPriceInPaise)} / ${unitLabel}`
                        : "Enquire for Rental"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        <div className={styles.summaryBox}>
          {summary.hasPricedItems ? (
            <div className={styles.summaryRow}>
              <span>Priced Products Subtotal</span>
              <strong>{formatCurrencyFromPaise(summary.knownSubtotalInPaise)}</strong>
            </div>
          ) : null}
          {summary.hasUnpricedItems ? (
            <div className={styles.summaryRow}>
              <span>Enquiry-Only Products</span>
              <strong>{summary.enquiryItemCount} (Price on Request)</strong>
            </div>
          ) : null}
          <div className={styles.summaryRow}>
            <span>Delivery Charges</span>
            <span>Will be confirmed by LifeCare Surgicals</span>
          </div>
          {draft.notes ? (
            <div className={styles.notesPreview}>
              <strong>Additional Notes:</strong> {draft.notes}
            </div>
          ) : null}
        </div>

        <div className={styles.actions}>
          <Button onClick={onEditDetails} variant="outline" size="md">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Edit Details</span>
          </Button>
          <Button href={ROUTES.cart} variant="ghost" size="md">
            Back to Cart
          </Button>
          <Button
            onClick={handleConfirmWhatsApp}
            variant="whatsapp"
            size="lg"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Confirm and Continue to WhatsApp</span>
          </Button>
        </div>

        {openedWhatsApp ? (
          <div className={styles.statusNotice} role="status">
            <Info size={18} className={styles.noticeIcon} aria-hidden="true" />
            <p>
              WhatsApp has been opened with your order enquiry. Please press Send
              in WhatsApp to share it with LifeCare Surgicals. Your order is not
              confirmed until the store responds.
            </p>
          </div>
        ) : null}

        <div className={styles.fallbackBox}>
          <div className={styles.fallbackHeader}>
            <span className={styles.fallbackTitle}>
              WhatsApp Message Preview (Fallback)
            </span>
            <button
              type="button"
              onClick={handleCopyMessage}
              className={styles.copyBtn}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy Message"}</span>
            </button>
          </div>
          <pre className={styles.messagePre}>{formattedMessage}</pre>
        </div>
      </div>
    </div>
  );
}
