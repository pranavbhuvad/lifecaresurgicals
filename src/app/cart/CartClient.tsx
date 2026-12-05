"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CalendarClock, PackageSearch, ShoppingBag, Trash2 } from "lucide-react";
import { CartList } from "@/components/cart/CartList/CartList";
import { CartSummary } from "@/components/cart/CartSummary/CartSummary";
import { Button } from "@/components/common/Button/Button";
import { EmptyState } from "@/components/common/EmptyState/EmptyState";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { ProductQuantity } from "@/components/products/ProductQuantity/ProductQuantity";
import { cartService } from "@/features/cart/cart.service";
import { useCart } from "@/hooks/useCart";
import { assetUrl, ROUTES } from "@/lib/constants";
import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { isPriceAvailable } from "@/lib/pricing";
import styles from "./cart.module.css";

export function CartClient() {
  const {
    isHydrated,
    items,
    summary,
    rentalItems,
    rentalSummary,
    updateQuantity,
    removeItem,
    setItems,
    clearCart,
    updateRentalQuantity,
    updateRentalDuration,
    removeRentalItem,
    clearRentalCart,
  } = useCart();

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
    return <p className={styles.loading}>Loading your shopping cart...</p>;
  }

  if (items.length === 0 && rentalItems.length === 0) {
    return (
      <EmptyState
        title="Your Shopping Cart is Empty"
        description="Explore our range of surgical, orthopedic, mobility, and patient-care products to add items to your cart."
        icon={<ShoppingBag size={28} />}
        action={
          <>
            <Button href={ROUTES.shop} variant="primary" size="lg">
              Browse Products
            </Button>
            <Button href={ROUTES.rentals} variant="outline" size="lg">
              Equipment on Rent
            </Button>
            <WhatsAppButton
              label="Enquire on WhatsApp"
              message="Hello LifeCare Surgicals, I would like to enquire about your healthcare products."
            />
          </>
        }
      />
    );
  }

  return (
    <div className={styles.sections}>
      {items.length > 0 ? (
        <div className={styles.layout}>
          <CartList
            summary={summary}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            onClearCart={clearCart}
          />
          <CartSummary summary={summary} className={styles.stickySummary} />
        </div>
      ) : null}

      {rentalItems.length > 0 ? (
        <section
          className={styles.rentalSection}
          aria-label="Rental enquiries"
        >
          <div className={styles.rentalHeader}>
            <div className={styles.rentalTitleWrap}>
              <CalendarClock size={20} aria-hidden="true" />
              <h2>Medical Equipment Rental Enquiries</h2>
            </div>
            <button
              type="button"
              onClick={clearRentalCart}
              className={styles.clearRentalBtn}
            >
              Clear Rental Enquiries
            </button>
          </div>

          <div className={styles.layout}>
            <div className={styles.rentalList}>
              {rentalItems.map((item) => {
                const hasRate = isPriceAvailable(item.rentalPriceInPaise);
                const unitLabel = item.durationUnit.toLowerCase();
                return (
                  <article key={item.productId} className={styles.rentalCard}>
                    <Link
                      href={ROUTES.rentalDetail(item.slug)}
                      className={styles.rentalThumbLink}
                    >
                      {item.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={assetUrl(item.imageUrl)}
                          alt={item.name}
                          className={styles.rentalThumb}
                        />
                      ) : (
                        <PackageSearch size={20} aria-hidden="true" />
                      )}
                    </Link>

                    <div className={styles.rentalBody}>
                      <div className={styles.rentalTop}>
                        <div>
                          <Link href={ROUTES.rentalDetail(item.slug)}>
                            <h3 className={styles.rentalName}>{item.name}</h3>
                          </Link>
                          {item.sku ? (
                            <span className={styles.rentalSku}>
                              SKU: {item.sku}
                            </span>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeRentalItem(item.productId)}
                          className={styles.removeBtn}
                          aria-label={`Remove ${item.name} rental enquiry`}
                        >
                          <Trash2 size={15} />
                          <span>Remove</span>
                        </button>
                      </div>

                      <div className={styles.rentalControls}>
                        <div>
                          <span className={styles.controlLabel}>Rate</span>
                          <span className={styles.rateText}>
                            {hasRate
                              ? `${formatCurrencyFromPaise(item.rentalPriceInPaise)} / ${unitLabel}`
                              : "Enquire for Rental"}
                          </span>
                        </div>

                        <div>
                          <span className={styles.controlLabel}>Quantity</span>
                          <ProductQuantity
                            value={item.quantity}
                            min={1}
                            onChange={(qty) =>
                              updateRentalQuantity(item.productId, qty)
                            }
                          />
                        </div>

                        <div>
                          <span className={styles.controlLabel}>
                            Duration ({unitLabel}s)
                          </span>
                          <ProductQuantity
                            value={item.duration}
                            min={item.minimumDuration}
                            max={item.maximumDuration ?? 365}
                            onChange={(dur) =>
                              updateRentalDuration(item.productId, dur)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className={styles.rentalSummaryCard}>
              <h3>Rental Enquiry Summary</h3>
              <div className={styles.summaryRow}>
                <span>Rental Items</span>
                <strong>{rentalSummary.totalItems}</strong>
              </div>
              <div className={styles.summaryRow}>
                <span>Estimated Rental Total</span>
                <strong>
                  {rentalSummary.estimatedRentalTotalInPaise !== null
                    ? formatCurrencyFromPaise(
                        rentalSummary.estimatedRentalTotalInPaise
                      )
                    : "To Be Confirmed"}
                </strong>
              </div>
              {rentalSummary.totalDepositInPaise !== null ? (
                <div className={styles.summaryRow}>
                  <span>Estimated Refundable Deposit</span>
                  <strong>
                    {formatCurrencyFromPaise(rentalSummary.totalDepositInPaise)}
                  </strong>
                </div>
              ) : null}
              <p className={styles.estimateNote}>
                Rental estimates are indicative only and are not a confirmed
                quotation. Availability, deposit, delivery, and collection are
                confirmed on WhatsApp.
              </p>
              <Button href={ROUTES.checkout} variant="primary" size="lg">
                Proceed to Enquiry Checkout
              </Button>
            </aside>
          </div>
        </section>
      ) : null}
    </div>
  );
}
