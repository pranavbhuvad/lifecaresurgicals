import { apiClient } from "@/lib/axios";
import type { OrderEnquiry } from "@/types/order";

export const ordersService = {
  /**
   * Placeholder endpoint bridge for future NestJS backend `/orders/enquiries`.
   */
  async submitEnquiry(payload: OrderEnquiry): Promise<OrderEnquiry> {
    const response = await apiClient.post<OrderEnquiry>(
      "/orders/enquiries",
      payload
    );
    return response.data;
  },
};
