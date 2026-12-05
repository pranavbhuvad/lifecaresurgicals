"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { CheckoutDraft } from "@/types/cart";
import styles from "./CustomerDetails.module.css";

export interface CustomerDetailsProps {
  register: UseFormRegister<CheckoutDraft>;
  errors: FieldErrors<CheckoutDraft>;
}

export function CustomerDetails({ register, errors }: CustomerDetailsProps) {
  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>Customer Information</legend>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="checkout-fullName" className={styles.label}>
            Full Name <span className={styles.required}>*</span>
          </label>
          <input
            id="checkout-fullName"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            className={styles.input}
            aria-invalid={Boolean(errors.fullName)}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <span className={styles.error} role="alert">
              {errors.fullName.message}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="checkout-phone" className={styles.label}>
            Mobile Number <span className={styles.required}>*</span>
          </label>
          <input
            id="checkout-phone"
            type="tel"
            autoComplete="tel"
            placeholder="e.g. 9876543210"
            className={styles.input}
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
          {errors.phone ? (
            <span className={styles.error} role="alert">
              {errors.phone.message}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="checkout-email" className={styles.label}>
            Email Address (Optional)
          </label>
          <input
            id="checkout-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={styles.input}
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <span className={styles.error} role="alert">
              {errors.email.message}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="checkout-org" className={styles.label}>
            Company / Hospital Name (Optional)
          </label>
          <input
            id="checkout-org"
            type="text"
            autoComplete="organization"
            placeholder="Hospital, clinic, or organization"
            className={styles.input}
            {...register("organizationName")}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="checkout-gst" className={styles.label}>
            GST Number (Optional)
          </label>
          <input
            id="checkout-gst"
            type="text"
            placeholder="15-character GSTIN if applicable"
            className={styles.input}
            {...register("gstNumber")}
          />
        </div>
      </div>
    </fieldset>
  );
}
