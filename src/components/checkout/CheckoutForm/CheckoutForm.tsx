"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { ROUTES } from "@/lib/constants";
import type { CheckoutDraft } from "@/types/cart";
import { CustomerDetails } from "../CustomerDetails/CustomerDetails";
import { DeliveryAddress } from "../DeliveryAddress/DeliveryAddress";
import styles from "./CheckoutForm.module.css";

function normalizeIndianPhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => /^[6-9]\d{9}$/.test(normalizeIndianPhone(val)),
      "Enter a valid 10-digit Indian mobile number"
    ),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .or(z.literal("")),
  organizationName: z.string().trim(),
  gstNumber: z.string().trim(),
  addressLine1: z.string().trim().min(5, "Delivery address is required"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "PIN code must contain 6 digits"),
  deliveryInstructions: z.string().trim(),
  notes: z.string().trim(),
});

export interface CheckoutFormProps {
  initialValues: CheckoutDraft;
  onDraftChange: (draft: Partial<CheckoutDraft>) => void;
  onSubmitValid: (values: CheckoutDraft) => void;
}

export function CheckoutForm({
  initialValues,
  onDraftChange,
  onSubmitValid,
}: CheckoutFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutDraft>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: initialValues,
  });

  useEffect(() => {
    const subscription = watch((value) => {
      onDraftChange(value as Partial<CheckoutDraft>);
    });
    return () => subscription.unsubscribe();
  }, [watch, onDraftChange]);

  return (
    <form
      onSubmit={handleSubmit(onSubmitValid)}
      className={styles.form}
      noValidate
    >
      <CustomerDetails register={register} errors={errors} />
      <DeliveryAddress register={register} errors={errors} />

      <fieldset className={styles.notesFieldset}>
        <legend className={styles.legend}>Additional Notes</legend>
        <div className={styles.notesWrap}>
          <label htmlFor="checkout-notes" className={styles.label}>
            Additional Notes (Optional)
          </label>
          <textarea
            id="checkout-notes"
            rows={3}
            placeholder="Any sizing questions, bulk requirements, or special notes..."
            className={styles.textarea}
            {...register("notes")}
          />
        </div>
      </fieldset>

      <div className={styles.actions}>
        <Button href={ROUTES.cart} variant="outline" size="lg">
          Back to Cart
        </Button>
        <Button type="submit" variant="primary" size="lg">
          <span>Review Order</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
