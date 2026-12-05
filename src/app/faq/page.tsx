import type { Metadata } from "next";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { Button } from "@/components/common/Button/Button";
import { JsonLd } from "@/components/common/JsonLd/JsonLd";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { BUSINESS_CONTACT, ROUTES } from "@/lib/constants";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import styles from "./faq.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions | LifeCare Surgicals Pune",
  description:
    "Answers to common questions about ordering surgical and healthcare products, pricing, WhatsApp checkout, bulk orders, and rentals at LifeCare Surgicals.",
  path: ROUTES.faq,
  image: "/images/healthcare/homepage-hero.png",
  imageAlt: "LifeCare Surgicals FAQ",
});

const FAQ_ITEMS = [
  {
    q: "How do I place an order on LifeCare Surgicals?",
    a: "Add your required products to the cart, proceed to checkout, enter your delivery details, review your order summary, and click 'Confirm and Continue to WhatsApp'. Our team will confirm availability, delivery charges, and final pricing directly on WhatsApp.",
  },
  {
    q: "Do I need to pay online to submit an order enquiry?",
    a: "No online payment is required on this website. All orders and enquiries are coordinated directly with LifeCare Surgicals via WhatsApp or phone (+91 88041 38804).",
  },
  {
    q: "Why do some products say 'Enquire for Price'?",
    a: "Products whose pricing varies or requires confirmation are marked 'Enquire for Price'. You can add them to your cart as enquiry-only items or message us directly on WhatsApp for an accurate quote.",
  },
  {
    q: "How do I know which brace or belt size to choose?",
    a: "Message us on WhatsApp or call +91 88041 38804 before placing your order and our staff will help you select the right size.",
  },
  {
    q: "Do you supply bulk orders for hospitals and clinics?",
    a: "Yes. We supply hospitals, clinics, nursing homes, and medical distributors. Visit our Bulk Orders page to submit a bulk quote enquiry via WhatsApp.",
  },
  {
    q: "Can I enquire about medical equipment on rent?",
    a: "Yes. Visit our Rentals page or message us on WhatsApp to check rental availability, duration terms, refundable deposit, and Pune delivery arrangements.",
  },
  {
    q: "Where is the LifeCare Surgicals store located?",
    a: `Our store is located at ${BUSINESS_CONTACT.address}.`,
  },
] as const;

export default function FaqPage() {
  const breadcrumbItems = [
    { label: "Home", href: ROUTES.home },
    { label: "FAQ" },
  ];

  return (
    <div className={styles.page}>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbItems)} />
      <JsonLd data={buildFaqJsonLd(FAQ_ITEMS)} />
      <div className="container">
        <Breadcrumb items={breadcrumbItems} />

        <header className={styles.header}>
          <span className={styles.eyebrow}>Help &amp; Information</span>
          <h1 className={styles.title}>Frequently Asked Questions</h1>
          <p className={styles.subtitle}>
            Find quick answers about ordering, pricing, sizing support, bulk
            supply, and equipment rentals.
          </p>
        </header>

        <div className={styles.list}>
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary className={styles.question}>{item.q}</summary>
              <p className={styles.answer}>{item.a}</p>
            </details>
          ))}
        </div>

        <div className={styles.ctaBox}>
          <div>
            <h2>Still Have Questions?</h2>
            <p>Reach out directly to our Pune team for immediate assistance.</p>
          </div>
          <div className={styles.ctaActions}>
            <WhatsAppButton label="Enquire on WhatsApp" />
            <Button href={ROUTES.contact} variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
