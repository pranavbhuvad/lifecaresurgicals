"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";
import styles from "./Navigation.module.css";

export interface NavigationProps {
  categories: Category[];
  className?: string;
}

const NAV_LINKS = [
  { label: "Home", href: ROUTES.home },
  { label: "About Us", href: ROUTES.about },
  { label: "Our Products", href: ROUTES.shop },
  { label: "Rentals", href: ROUTES.rentals },
  { label: "Services", href: ROUTES.services },
  { label: "Bulk Orders", href: ROUTES.hospitals },
  { label: "Contact Us", href: ROUTES.contact },
] as const;

export function Navigation({ categories, className }: NavigationProps) {
  const pathname = usePathname();
  const [hoverOpen, setHoverOpen] = useState(false);
  const [clickOpen, setClickOpen] = useState(false);
  const dropdownOpen = hoverOpen || clickOpen;
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setHoverOpen(false);
        setClickOpen(false);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setHoverOpen(false);
        setClickOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function closeDropdown() {
    setHoverOpen(false);
    setClickOpen(false);
  }

  return (
    <nav aria-label="Main navigation" className={cn(styles.nav, className)}>
      {NAV_LINKS.slice(0, 3).map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            styles.link,
            pathname === item.href && styles.activeLink
          )}
        >
          {item.label}
        </Link>
      ))}

      <div
        ref={dropdownRef}
        className={styles.dropdownWrapper}
        onMouseEnter={() => setHoverOpen(true)}
        onMouseLeave={() => setHoverOpen(false)}
      >
        <button
          type="button"
          className={cn(styles.link, styles.dropdownTrigger)}
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
          onClick={() => setClickOpen((prev) => !prev)}
        >
          <span>Categories</span>
          <ChevronDown
            size={15}
            className={cn(styles.chevron, dropdownOpen && styles.chevronOpen)}
            aria-hidden="true"
          />
        </button>

        {dropdownOpen ? (
          <div className={styles.megaMenu} role="menu">
            <div className={styles.megaGrid}>
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={ROUTES.category(category.slug)}
                  className={styles.megaItem}
                  role="menuitem"
                  onClick={closeDropdown}
                >
                  <span className={styles.megaTitle}>{category.name}</span>
                  <span className={styles.megaDesc}>{category.description}</span>
                </Link>
              ))}
            </div>
            <div className={styles.megaFooter}>
              <Link
                href={ROUTES.shop}
                className={styles.megaAllLink}
                onClick={closeDropdown}
              >
                <span>Browse All Products</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href={ROUTES.hospitals}
                className={styles.megaBulkLink}
                onClick={closeDropdown}
              >
                <span>Hospital &amp; Bulk Orders</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : null}
      </div>

      {NAV_LINKS.slice(3).map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            styles.link,
            pathname === item.href && styles.activeLink
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
