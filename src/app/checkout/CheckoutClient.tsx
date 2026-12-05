"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary/OrderSummary";
import { WhatsAppCheckout } from "@/components/checkout/WhatsAppCheckout/WhatsAppCheckout";
import { Button } from "@/components/common/Button/Button";
import { EmptyState } from "@/components/common/EmptyState/EmptyState";
import { cartService } from "@/features/cart/cart.service";
import { useCart } from "@/hooks/useCart";
import { ROUTES } from "@/lib/constants";
import type { CheckoutDraft } from "@/types/cart";
import styles from "./checkout.module.css";

export function CheckoutClient() {
  const {
    isHydrated,
    items,
    summary,
    rentalItems,
    rentalSummary,
    checkoutDraft,
    setItems,
    setCheckoutDraft,
  } = useCart();

  const [step, setStep] = useState<"form" | "review">("form");
  const [submittedDraft, setSubmittedDraft] = useState<CheckoutDraft | null>(
    null
  );

  useEffect(() => {
    if (!isHydrated || items.length === 0) {
      return;
    }
    const { validItems, removedCount } = cartService.validateCartItems(items);
    if (removedCount > 0) {
      setItems(validItems);
    }
  }, [isHydrated, items, setItems]);

  if (!isHydrated) {
    return <p className={styles.loading}>Loading checkout...</p>;
  }

  if (items.length === 0 && rentalItems.length === 0) {
    return (
      <EmptyState
        title="Your Cart is Empty"
        description="Please add products or rental enquiries to your cart before proceeding to checkout."
        icon={<ShoppingBag size={28} />}
        action={
          <>
            <Button href={ROUTES.shop} variant="primary" size="lg">
              Browse Products
            </Button>
            <Button href={ROUTES.rentals} variant="outline" size="lg">
              Equipment on Rent
            </Button>
          </>
        }
      />
    );
  }

  if (step === "review" && submittedDraft) {
    return (
      <WhatsAppCheckout
        draft={submittedDraft}
        summary={summary}
        rentalSummary={rentalSummary}
        onEditDetails={() => setStep("form")}
      />
    );
  }

  return (
    <div className={styles.layout}>
      <CheckoutForm
        initialValues={checkoutDraft}
        onDraftChange={setCheckoutDraft}
        onSubmitValid={(values) => {
          setCheckoutDraft(values);
          setSubmittedDraft(values);
          setStep("review");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
      <OrderSummary
        summary={summary}
        rentalSummary={rentalSummary}
        className={styles.stickySummary}
      />
    </div>
  );
}
