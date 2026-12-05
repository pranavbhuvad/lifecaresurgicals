export type CustomerType = "INDIVIDUAL" | "CLINIC" | "HOSPITAL";

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email?: string;
  customerType: CustomerType;
  organizationName?: string;
  gstNumber?: string;
}

export interface DeliveryAddress {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  landmark?: string;
}
