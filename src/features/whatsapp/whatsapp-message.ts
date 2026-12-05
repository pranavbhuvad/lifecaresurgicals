import { formatCurrencyFromPaise } from "@/lib/formatCurrency";
import { isPriceAvailable } from "@/lib/pricing";
import type { CheckoutDraft, RentalCartItem } from "@/types/cart";
import type { OrderEnquiry } from "@/types/order";

export interface ProductEnquiryPayload {
  productName: string;
  sku?: string;
  productUrl?: string;
}

export function formatWhatsAppProductEnquiryMessage(
  payload: ProductEnquiryPayload
): string {
  const lines = [
    "Hello LifeCare Surgicals, I would like to enquire about this product:",
    "",
    `*Product:* ${payload.productName}`,
  ];

  if (payload.sku) {
    lines.push(`*SKU:* ${payload.sku}`);
  }

  if (payload.productUrl) {
    lines.push(`*Product Link:* ${payload.productUrl}`);
  }

  return lines.join("\n");
}

export function formatWhatsAppOrderMessage(enquiry: OrderEnquiry): string {
  const lines: string[] = [
    "LIFECARE SURGICALS — ORDER ENQUIRY",
    "",
    "Customer Details:",
    `- Full Name: ${enquiry.customer.fullName}`,
    `- Mobile Number: ${enquiry.customer.phone}`,
  ];

  if (enquiry.customer.email) {
    lines.push(`- Email: ${enquiry.customer.email}`);
  }

  if (enquiry.customer.organizationName) {
    lines.push(`- Company / Hospital: ${enquiry.customer.organizationName}`);
  }

  if (enquiry.customer.gstNumber) {
    lines.push(`- GST Number: ${enquiry.customer.gstNumber}`);
  }

  lines.push(
    "",
    "Delivery Details:",
    `- Address: ${enquiry.deliveryAddress.addressLine1}`,
    `- City: ${enquiry.deliveryAddress.city}`,
    `- State: ${enquiry.deliveryAddress.state}`,
    `- PIN Code: ${enquiry.deliveryAddress.postalCode}`
  );

  if (enquiry.deliveryAddress.landmark) {
    lines.push(`- Delivery Instructions: ${enquiry.deliveryAddress.landmark}`);
  }

  lines.push("", "Order Items:");

  let enquiryOnlyCount = 0;

  enquiry.items.forEach((item, index) => {
    const skuText = item.sku ? ` (SKU: ${item.sku})` : "";
    if (
      isPriceAvailable(item.unitPriceInPaise) &&
      isPriceAvailable(item.lineTotalInPaise)
    ) {
      const unitFormatted = formatCurrencyFromPaise(item.unitPriceInPaise);
      const lineFormatted = formatCurrencyFromPaise(item.lineTotalInPaise);
      lines.push(
        `${index + 1}. ${item.name}${skuText} | Qty: ${item.quantity} | Unit: ${unitFormatted} | Subtotal: ${lineFormatted}`
      );
    } else {
      enquiryOnlyCount += 1;
      lines.push(
        `${index + 1}. ${item.name}${skuText} | Qty: ${item.quantity} | Price on Request`
      );
    }
  });

  lines.push("", "Order Summary:");
  if (enquiry.knownTotalInPaise > 0) {
    lines.push(
      `- Priced Products Subtotal: ${formatCurrencyFromPaise(enquiry.knownTotalInPaise)}`
    );
  }
  lines.push(`- Enquiry-Only Products: ${enquiryOnlyCount}`);
  lines.push("- Delivery Charges: To Be Confirmed");

  if (enquiry.notes) {
    lines.push("", "Additional Notes:", enquiry.notes);
  }

  lines.push(
    "",
    "Please confirm product availability, delivery details, and final pricing. Thank you."
  );

  return lines.join("\n");
}

export function formatWhatsAppRentalEnquiryMessage(
  draft: CheckoutDraft,
  rentalItems: RentalCartItem[]
): string {
  const lines: string[] = [
    "LIFECARE SURGICALS — RENTAL ENQUIRY",
    "",
    "Customer Details:",
    `- Full Name: ${draft.fullName}`,
    `- Mobile Number: ${draft.phone}`,
  ];

  if (draft.email) {
    lines.push(`- Email: ${draft.email}`);
  }
  if (draft.organizationName) {
    lines.push(`- Company / Hospital: ${draft.organizationName}`);
  }

  lines.push(
    "",
    "Delivery Details:",
    `- Address: ${draft.addressLine1}`,
    `- City: ${draft.city}`,
    `- State: ${draft.state}`,
    `- PIN Code: ${draft.postalCode}`
  );

  if (draft.deliveryInstructions) {
    lines.push(`- Delivery Instructions: ${draft.deliveryInstructions}`);
  }

  lines.push("", "Rental Items:");

  rentalItems.forEach((item, index) => {
    const skuText = item.sku ? ` (SKU: ${item.sku})` : "";
    const unitLabel = item.durationUnit.toLowerCase();
    const rateText = isPriceAvailable(item.rentalPriceInPaise)
      ? `${formatCurrencyFromPaise(item.rentalPriceInPaise)} / ${unitLabel}`
      : "Enquire for Rental";
    const depositText = isPriceAvailable(item.refundableDepositInPaise)
      ? ` | Deposit: ${formatCurrencyFromPaise(item.refundableDepositInPaise)}`
      : "";

    lines.push(
      `${index + 1}. ${item.name}${skuText} | Qty: ${item.quantity} | Duration: ${item.duration} ${unitLabel}(s) | Rate: ${rateText}${depositText}`
    );
  });

  if (draft.notes) {
    lines.push("", "Additional Notes:", draft.notes);
  }

  lines.push(
    "",
    "Please confirm rental availability, pricing, deposit, delivery, and collection arrangements. Thank you."
  );

  return lines.join("\n");
}
