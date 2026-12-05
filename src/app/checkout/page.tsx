import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { ROUTES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { CheckoutClient } from "./CheckoutClient";
import styles from "./checkout.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Checkout & Order Enquiry | LifeCare Surgicals",
  description:
    "Enter your customer and delivery details to review your order and send an enquiry to LifeCare Surgicals via WhatsApp.",
  path: ROUTES.checkout,
  noIndex: true,
});

export default function CheckoutPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <Breadcrumb
          items={[
            { label: "Home", href: ROUTES.home },
            { label: "Cart", href: ROUTES.cart },
            { label: "Checkout" },
          ]}
        />

        <header className={styles.header}>
          <span className={styles.eyebrow}>WhatsApp Order Enquiry</span>
          <h1 className={styles.title}>Checkout &amp; Delivery Details</h1>
          <p className={styles.subtitle}>
            Complete your details below to review your order and submit it to
            LifeCare Surgicals via WhatsApp. No online payment is required.
          </p>
        </header>

        <CheckoutClient />
      </div>
    </div>
  );
}
