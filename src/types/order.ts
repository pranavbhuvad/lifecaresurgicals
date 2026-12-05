import type { CustomerDetails, DeliveryAddress } from "./customer";

export type OrderEnquiryStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "CONFIRMED"
  | "CANCELLED";

export type OrderChannel = "WHATSAPP" | "PORTAL" | "HOSPITAL_BULK";

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  unit: string;
  quantity: number;
  /** Unit price in integer INR paise; null when price is on request. */
  unitPriceInPaise: number | null;
  /** Line total in integer INR paise; null when price is on request. */
  lineTotalInPaise: number | null;
}

export interface OrderEnquiry {
  id?: string;
  referenceCode?: string;
  channel: OrderChannel;
  status: OrderEnquiryStatus;
  customer: CustomerDetails;
  deliveryAddress: DeliveryAddress;
  items: OrderItem[];
  notes?: string;
  knownTotalInPaise: number;
  hasUnpricedItems: boolean;
  createdAt?: string;
}
