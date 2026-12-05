import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button/Button";
import { EmptyState } from "@/components/common/EmptyState/EmptyState";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { WhatsAppButton } from "@/components/common/WhatsAppButton/WhatsAppButton";
import { ProductGrid } from "@/components/products/ProductGrid/ProductGrid";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import styles from "./FeaturedProducts.module.css";

export interface FeaturedProductsProps {
  products: Product[];
  brandNamesById?: Record<string, string>;
  className?: string;
}

export function FeaturedProducts({
  products,
  brandNamesById = {},
  className,
}: FeaturedProductsProps) {
  return (
    <section
      id="featured-products"
      className={cn(styles.section, className)}
    >
      <div className="container">
        <SectionHeading
          eyebrow="Featured Products"
          title="Explore Our Healthcare Products"
          subtitle="Quality-focused surgical, orthopedic, mobility, and diagnostic products ready for home care and clinical use."
          action={
            <Link href={ROUTES.shop} className={styles.viewAll}>
              <span>Browse Catalogue</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        />

        {products.length > 0 ? (
          <ProductGrid products={products} brandNamesById={brandNamesById} />
        ) : (
          <EmptyState
            title="Product Catalogue Coming Soon"
            description="We are updating our online product listings. Contact our Pune store or enquire on WhatsApp for immediate pricing and stock availability."
            action={
              <>
                <WhatsAppButton
                  label="Enquire on WhatsApp"
                  message="Hello LifeCare Surgicals, I would like to check product availability and pricing."
                />
                <Button href={ROUTES.contact} variant="outline">
                  Contact Us
                </Button>
              </>
            }
          />
        )}
      </div>
    </section>
  );
}
