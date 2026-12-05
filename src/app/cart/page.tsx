import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { ROUTES } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { CartClient } from "./CartClient";
import styles from "./cart.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Shopping Cart | LifeCare Surgicals",
  description:
    "Review your selected surgical and healthcare products before proceeding to WhatsApp order enquiry.",
  path: ROUTES.cart,
  noIndex: true,
});

export default function CartPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <Breadcrumb
          items={[{ label: "Home", href: ROUTES.home }, { label: "Cart" }]}
        />

        <header className={styles.header}>
          <span className={styles.eyebrow}>Order Bag</span>
          <h1 className={styles.title}>Your Shopping Cart</h1>
        </header>

        <CartClient />
      </div>
    </div>
  );
}
