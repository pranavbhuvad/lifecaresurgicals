"use client";

import { useState } from "react";
import { PackageSearch } from "lucide-react";
import { assetUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/product";
import styles from "./ProductGallery.module.css";

export interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  className?: string;
}

export function ProductGallery({
  images,
  productName,
  className,
}: ProductGalleryProps) {
  const initialIndex = Math.max(
    0,
    images.findIndex((img) => img.isPrimary)
  );
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const activeImage = images[selectedIndex] ?? images[0];

  return (
    <div className={cn(styles.gallery, className)}>
      <div className={styles.mainFrame}>
        {activeImage?.url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={assetUrl(activeImage.url)}
            alt={activeImage.alt || productName}
            className={styles.mainImage}
          />
        ) : (
          <div className={styles.placeholder}>
            <PackageSearch size={42} aria-hidden="true" />
            <span>{productName}</span>
          </div>
        )}
      </div>

      {images.length > 1 ? (
        <div className={styles.thumbs}>
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={cn(
                styles.thumbBtn,
                index === selectedIndex && styles.thumbActive
              )}
              aria-label={`View image ${index + 1} of ${productName}`}
              aria-pressed={index === selectedIndex}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(image.url)}
                alt={image.alt || `${productName} thumbnail ${index + 1}`}
                className={styles.thumbImage}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
