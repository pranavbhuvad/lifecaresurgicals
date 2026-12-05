"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { CheckoutDraft } from "@/types/cart";
import styles from "./DeliveryAddress.module.css";

export interface DeliveryAddressProps {
  register: UseFormRegister<CheckoutDraft>;
  errors: FieldErrors<CheckoutDraft>;
}

export function DeliveryAddress({ register, errors }: DeliveryAddressProps) {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Delivery Details</legend>

      <div className={styles.grid}>
        <div className={styles.fieldFull}>
          <label htmlFor="checkout-address" className={styles.label}>
            Delivery Address <span className={styles.required}>*</span>
          </label>
          <textarea
            id="checkout-address"
            rows={2}
            autoComplete="street-address"
            placeholder="House / Flat no., Building, Street, Area"
            className={styles.textarea}
            aria-invalid={Boolean(errors.addressLine1)}
            {...register("addressLine1")}
          />
          {errors.addressLine1 ? (
            <span className={styles.error} role="alert">
              {errors.addressLine1.message}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="checkout-city" className={styles.label}>
            City <span className={styles.required}>*</span>
          </label>
          <input
            id="checkout-city"
            type="text"
            autoComplete="address-level2"
            placeholder="e.g. Pune"
            className={styles.input}
            aria-invalid={Boolean(errors.city)}
            {...register("city")}
          />
          {errors.city ? (
            <span className={styles.error} role="alert">
              {errors.city.message}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="checkout-state" className={styles.label}>
            State <span className={styles.required}>*</span>
          </label>
          <input
            id="checkout-state"
            type="text"
            autoComplete="address-level1"
            placeholder="e.g. Maharashtra"
            className={styles.input}
            aria-invalid={Boolean(errors.state)}
            {...register("state")}
          />
          {errors.state ? (
            <span className={styles.error} role="alert">
              {errors.state.message}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="checkout-postalCode" className={styles.label}>
            PIN Code <span className={styles.required}>*</span>
          </label>
          <input
            id="checkout-postalCode"
            type="text"
            inputMode="numeric"
            maxLength={6}
            autoComplete="postal-code"
            placeholder="6-digit PIN code"
            className={styles.input}
            aria-invalid={Boolean(errors.postalCode)}
            {...register("postalCode")}
          />
          {errors.postalCode ? (
            <span className={styles.error} role="alert">
              {errors.postalCode.message}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="checkout-instructions" className={styles.label}>
            Delivery Instructions (Optional)
          </label>
          <input
            id="checkout-instructions"
            type="text"
            placeholder="Landmark or preferred delivery timing"
            className={styles.input}
            {...register("deliveryInstructions")}
          />
        </div>
      </div>
    </fieldset>
  );
}
