import { WHATSAPP_NUMBER } from "@/lib/constants";
import type { CheckoutDraft, RentalCartItem } from "@/types/cart";
import type { OrderEnquiry } from "@/types/order";
import {
  formatWhatsAppOrderMessage,
  formatWhatsAppProductEnquiryMessage,
  formatWhatsAppRentalEnquiryMessage,
  type ProductEnquiryPayload,
} from "./whatsapp-message";

export const whatsappService = {
  buildChatUrl(message: string, phoneNumber = WHATSAPP_NUMBER): string {
    const cleanPhone = phoneNumber.replace(/\D/g, "");
    const encodedMessage = encodeURIComponent(message);
    return cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodedMessage}`
      : `https://wa.me/?text=${encodedMessage}`;
  },

  buildProductEnquiryUrl(
    payload: ProductEnquiryPayload,
    phoneNumber = WHATSAPP_NUMBER
  ): string {
    const message = formatWhatsAppProductEnquiryMessage(payload);
    return this.buildChatUrl(message, phoneNumber);
  },

  buildOrderEnquiryUrl(
    enquiry: OrderEnquiry,
    phoneNumber = WHATSAPP_NUMBER
  ): string {
    const message = formatWhatsAppOrderMessage(enquiry);
    return this.buildChatUrl(message, phoneNumber);
  },

  buildRentalEnquiryUrl(
    draft: CheckoutDraft,
    rentalItems: RentalCartItem[],
    phoneNumber = WHATSAPP_NUMBER
  ): string {
    const message = formatWhatsAppRentalEnquiryMessage(draft, rentalItems);
    return this.buildChatUrl(message, phoneNumber);
  },
};
