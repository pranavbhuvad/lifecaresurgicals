"use client";

import { useState } from "react";
import Link from "next/link";
import { X, ChevronDown, Phone, MessageCircle } from "lucide-react";
import { BUSINESS_CONTACT, ROUTES } from "@/lib/constants";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";
import styles from "./MobileMenu.module.css";

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
}

export function MobileMenu({ isOpen, onClose, categories }: MobileMenuProps) {
  const [categoriesExpanded, setCategoriesExpanded] = useState(false);

  if (!isOpen) {
    return null;
  }

  const whatsappHref = whatsappService.buildChatUrl(
    "Hello LifeCare Surgicals, I would like to enquire about your products."
  );

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Mobile Navigation">
      <div className={styles.backdrop} onClick={onClose} />
      <div className={styles.drawer}>
        <div className={styles.header}>
          <span className={styles.brand}>LifeCare Surgicals</span>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className={styles.navList} aria-label="Mobile menu">
          <Link href={ROUTES.home} className={styles.navLink} onClick={onClose}>
            Home
          </Link>
          <Link href={ROUTES.about} className={styles.navLink} onClick={onClose}>
            About Us
          </Link>
          <Link href={ROUTES.shop} className={styles.navLink} onClick={onClose}>
            Our Products
          </Link>
          <Link href={ROUTES.rentals} className={styles.navLink} onClick={onClose}>
            Rentals
          </Link>

          <div className={styles.accordion}>
            <button
              type="button"
              className={styles.accordionTrigger}
              onClick={() => setCategoriesExpanded((prev) => !prev)}
              aria-expanded={categoriesExpanded}
            >
              <span>Categories</span>
              <ChevronDown
                size={16}
                className={cn(
                  styles.chevron,
                  categoriesExpanded && styles.chevronOpen
                )}
              />
            </button>
            {categoriesExpanded ? (
              <div className={styles.subList}>
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={ROUTES.category(category.slug)}
                    className={styles.subLink}
                    onClick={onClose}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <Link href={ROUTES.services} className={styles.navLink} onClick={onClose}>
            Services
          </Link>
          <Link href={ROUTES.hospitals} className={styles.navLink} onClick={onClose}>
            Bulk Orders
          </Link>
          <Link href={ROUTES.faq} className={styles.navLink} onClick={onClose}>
            FAQ
          </Link>
          <Link href={ROUTES.contact} className={styles.navLink} onClick={onClose}>
            Contact Us
          </Link>
        </nav>

        <div className={styles.footer}>
          <a href={BUSINESS_CONTACT.phoneHref} className={styles.contactBtn}>
            <Phone size={16} aria-hidden="true" />
            <span>{BUSINESS_CONTACT.phoneDisplay}</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
