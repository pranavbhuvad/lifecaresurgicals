import Link from "next/link";
import { MapPin, Phone, Star, MessageCircle, ExternalLink } from "lucide-react";
import { assetUrl, BUSINESS_CONTACT, ROUTES } from "@/lib/constants";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";
import styles from "./Footer.module.css";

export interface FooterProps {
  categories: Category[];
  className?: string;
}

export function Footer({ categories, className }: FooterProps) {
  const whatsappHref = whatsappService.buildChatUrl(
    "Hello LifeCare Surgicals, I would like to enquire about your products."
  );

  return (
    <footer className={cn(styles.footer, className)}>
      <div className={cn("container", styles.grid)}>
        <div className={styles.brandCol}>
          <Link href={ROUTES.home} className={styles.logoPill}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl("/images/branding/lifecare-logo.png")}
              alt="LifeCare Surgicals"
              className={styles.logoImage}
            />
          </Link>

          <p className={styles.description}>
            Pune-based supplier of surgical, orthopedic, mobility, and
            patient-care products serving healthcare professionals, hospitals,
            and families.
          </p>

          <div className={styles.ratingPill}>
            <Star size={14} className={styles.starIcon} aria-hidden="true" />
            <span>
              {BUSINESS_CONTACT.googleRating}/5 Google Rating ·{" "}
              {BUSINESS_CONTACT.googleReviewCount} Google Reviews
            </span>
          </div>
        </div>

        <div className={styles.linkCol}>
          <h3 className={styles.colHeading}>Quick Links &amp; Support</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href={ROUTES.home} className={styles.link}>
                Home
              </Link>
            </li>
            <li>
              <Link href={ROUTES.about} className={styles.link}>
                About Us
              </Link>
            </li>
            <li>
              <Link href={ROUTES.shop} className={styles.link}>
                Our Products
              </Link>
            </li>
            <li>
              <Link href={ROUTES.rentals} className={styles.link}>
                Medical Equipment on Rent
              </Link>
            </li>
            <li>
              <Link href={ROUTES.services} className={styles.link}>
                Services
              </Link>
            </li>
            <li>
              <Link href={ROUTES.hospitals} className={styles.link}>
                Hospital &amp; Bulk Orders
              </Link>
            </li>
            <li>
              <Link href={ROUTES.faq} className={styles.link}>
                FAQ
              </Link>
            </li>
            <li>
              <Link href={ROUTES.wishlist} className={styles.link}>
                Wishlist
              </Link>
            </li>
            <li>
              <Link href={ROUTES.cart} className={styles.link}>
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link href={ROUTES.contact} className={styles.link}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.linkCol}>
          <h3 className={styles.colHeading}>Product Categories</h3>
          <ul className={styles.linkList}>
            {categories.slice(0, 8).map((category) => (
              <li key={category.id}>
                <Link
                  href={ROUTES.category(category.slug)}
                  className={styles.link}
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.contactCol}>
          <h3 className={styles.colHeading}>Contact Information</h3>

          <div className={styles.contactItem}>
            <MapPin size={17} className={styles.contactIcon} aria-hidden="true" />
            <span>{BUSINESS_CONTACT.address}</span>
          </div>

          <a href={BUSINESS_CONTACT.phoneHref} className={styles.contactItem}>
            <Phone size={17} className={styles.contactIcon} aria-hidden="true" />
            <span>{BUSINESS_CONTACT.phoneDisplay}</span>
          </a>

          <div className={styles.contactActions}>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={BUSINESS_CONTACT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapLink}
            >
              <span>View on Google Maps</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={cn("container", styles.bottomInner)}>
          <span>© 2026 LifeCare Surgicals. All rights reserved.</span>
          <span>
            Product details are for reference. Consult a healthcare professional
            when required.
          </span>
        </div>
      </div>
    </footer>
  );
}
