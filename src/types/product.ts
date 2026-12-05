export type ProductAvailabilityStatus =
  | "IN_STOCK"
  | "LOW_STOCK"
  | "OUT_OF_STOCK"
  | "ON_REQUEST";

export type CommercialMode = "BUY" | "RENT" | "BOTH";

export type RentalPriceUnit = "DAY" | "WEEK" | "MONTH";

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  brandId: string | null;
  /** Commercial mode; defaults to BUY when omitted. */
  commercialMode?: CommercialMode;
  /** Selling price in integer INR paise; null when price is unavailable / on request. */
  priceInPaise: number | null;
  /** Maximum retail price in integer INR paise, if verified and applicable. */
  mrpInPaise: number | null;
  unit: string;
  minOrderQuantity: number;
  availabilityStatus: ProductAvailabilityStatus;
  isFeatured: boolean;
  isBulkOrderEligible: boolean;
  images: ProductImage[];
  specifications: ProductSpecification[];
  benefits: string[];
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  /** Optional rental configuration (never invented when unconfigured). */
  rentalEnabled?: boolean;
  rentalPriceInPaise?: number | null;
  rentalPriceUnit?: RentalPriceUnit;
  minimumRentalDuration?: number;
  maximumRentalDuration?: number | null;
  refundableDepositInPaise?: number | null;
  rentalTerms?: string;
  rentalImage?: string;
}

export interface ProductReview {
  id: string;
  productId?: string;
  authorName: string;
  authorRole?: string;
  organization?: string;
  rating: number;
  comment: string;
  avatarUrl?: string;
  createdAt: string;
}

export type ProductSortOption =
  | "featured"
  | "name_asc"
  | "name_desc"
  | "price_asc"
  | "price_desc";

export interface ProductFilterParams {
  categorySlug?: string;
  brandSlug?: string;
  search?: string;
  minPriceInPaise?: number;
  maxPriceInPaise?: number;
  onlyInStock?: boolean;
  onlyFeatured?: boolean;
  sortBy?: ProductSortOption;
}
