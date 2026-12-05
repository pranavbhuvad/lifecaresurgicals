"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  Search,
  Heart,
  ShoppingBag,
  MessageCircle,
  X,
} from "lucide-react";
import { assetUrl, ROUTES } from "@/lib/constants";
import { whatsappService } from "@/features/whatsapp/whatsapp.service";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/category";
import { AnnouncementBar } from "../AnnouncementBar/AnnouncementBar";
import { Navigation } from "../Navigation/Navigation";
import { MobileMenu } from "../MobileMenu/MobileMenu";
import styles from "./Header.module.css";

export interface HeaderProps {
  categories: Category[];
  className?: string;
}

export function Header({ categories, className }: HeaderProps) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalBagQuantity } = useCart();
  const { count: wishlistCount } = useWishlist();

  const whatsappHref = whatsappService.buildChatUrl(
    "Hello LifeCare Surgicals, I would like to enquire about your healthcare products."
  );

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`${ROUTES.shop}?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push(ROUTES.shop);
    }
    setSearchOpen(false);
  }

  return (
    <>
      <AnnouncementBar />
      <header className={cn(styles.header, className)}>
        <div className={cn("container", styles.inner)}>
          <div className={styles.leftGroup}>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={styles.menuButton}
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>

            <Link href={ROUTES.home} className={styles.logo}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl("/images/branding/lifecare-logo.png")}
                alt="LifeCare Surgicals"
                className={styles.logoImage}
              />
            </Link>
          </div>

          <Suspense
            fallback={
              <nav
                aria-label="Main navigation"
                className={styles.desktopNav}
              />
            }
          >
            <Navigation categories={categories} className={styles.desktopNav} />
          </Suspense>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className={styles.iconBtn}
              aria-label="Search products"
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X size={19} /> : <Search size={19} />}
            </button>

            <Link
              href={ROUTES.wishlist}
              className={styles.iconBtn}
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart size={19} />
              {wishlistCount > 0 ? (
                <span className={styles.badge}>{wishlistCount}</span>
              ) : null}
            </Link>

            <Link
              href={ROUTES.cart}
              className={styles.iconBtn}
              aria-label={`Shopping bag, ${totalBagQuantity} items`}
            >
              <ShoppingBag size={19} />
              <span className={styles.badge}>{totalBagQuantity}</span>
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(styles.iconBtn, styles.whatsappIcon)}
              aria-label="Enquire on WhatsApp"
              title="Enquire on WhatsApp"
            >
              <MessageCircle size={19} />
            </a>
          </div>
        </div>

        {searchOpen ? (
          <div className={styles.searchBar}>
            <form
              onSubmit={handleSearchSubmit}
              className={cn("container", styles.searchForm)}
            >
              <Search size={18} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search surgical, orthopedic, mobility or diagnostic products..."
                className={styles.searchInput}
                autoFocus
              />
              <button type="submit" className={styles.searchSubmit}>
                Search
              </button>
            </form>
          </div>
        ) : null}
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        categories={categories}
      />
    </>
  );
}
