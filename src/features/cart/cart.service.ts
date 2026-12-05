import productsData from "@/data/products.json";
import type { CartItem, RentalCartItem } from "@/types/cart";
import type { Product } from "@/types/product";

const catalogueProducts = productsData as Product[];
const catalogueById = new Map(
  catalogueProducts.map((product) => [product.id, product])
);

export const cartService = {
  isValidCatalogueProduct(productId: string): boolean {
    return catalogueById.has(productId);
  },

  validateCartItems(items: CartItem[]): {
    validItems: CartItem[];
    removedCount: number;
  } {
    const validItems: CartItem[] = [];
    let removedCount = 0;

    for (const item of items) {
      const product = catalogueById.get(item.productId);
      if (!product) {
        removedCount += 1;
        continue;
      }

      const primaryImage =
        product.images.find((image) => image.isPrimary) ?? product.images[0];
      const safeMin = Math.max(1, product.minOrderQuantity || 1);
      const safeQty = Math.max(safeMin, Math.floor(item.quantity || safeMin));

      validItems.push({
        productId: product.id,
        sku: product.sku,
        slug: product.slug,
        name: product.name,
        imageUrl: primaryImage?.url ?? item.imageUrl,
        unit: product.unit,
        unitPriceInPaise: product.priceInPaise,
        quantity: safeQty,
        minOrderQuantity: safeMin,
      });
    }

    return { validItems, removedCount };
  },

  toCartItem(product: Product, quantity?: number): CartItem {
    const primaryImage =
      product.images.find((image) => image.isPrimary) ?? product.images[0];
    const safeMin = Math.max(1, product.minOrderQuantity || 1);

    return {
      productId: product.id,
      sku: product.sku,
      slug: product.slug,
      name: product.name,
      imageUrl: primaryImage?.url ?? "",
      unit: product.unit,
      unitPriceInPaise: product.priceInPaise,
      quantity: Math.max(safeMin, Math.floor(quantity ?? safeMin)),
      minOrderQuantity: safeMin,
    };
  },

  toRentalCartItem(
    product: Product,
    quantity = 1,
    duration?: number
  ): RentalCartItem {
    const primaryImage =
      product.images.find((image) => image.isPrimary) ?? product.images[0];
    const minDuration = Math.max(1, product.minimumRentalDuration ?? 1);
    const maxDuration = product.maximumRentalDuration ?? null;
    const requestedDuration = Math.max(
      minDuration,
      Math.floor(duration ?? minDuration)
    );
    const clampedDuration =
      maxDuration !== null
        ? Math.min(maxDuration, requestedDuration)
        : requestedDuration;

    return {
      productId: product.id,
      sku: product.sku,
      slug: product.slug,
      name: product.name,
      imageUrl: product.rentalImage ?? primaryImage?.url ?? "",
      quantity: Math.max(1, Math.floor(quantity)),
      duration: clampedDuration,
      durationUnit: product.rentalPriceUnit ?? "MONTH",
      rentalPriceInPaise: product.rentalPriceInPaise ?? null,
      refundableDepositInPaise: product.refundableDepositInPaise ?? null,
      minimumDuration: minDuration,
      maximumDuration: maxDuration,
    };
  },
};
