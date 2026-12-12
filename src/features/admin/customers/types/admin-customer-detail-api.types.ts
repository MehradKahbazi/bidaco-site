import type { AdminCustomerApi } from "./admin-customer-api.types";
import type { AdminOrderStatus } from "@/features/admin/orders/types/admin-order-api.types";

/**
 * Saved customer address returned by the administrative customer API.
 */
export interface AdminCustomerDetailAddressApi {
  id: number;
  title: string | null;
  receiverName: string;
  mobile: string;
  province: string;
  city: string;
  postalCode: string;
  address: string;
  isDefault: boolean;
}

/**
 * Order summary returned in the customer order history.
 */
export interface AdminCustomerDetailOrderApi {
  id: number;
  orderNumber: string;
  status: AdminOrderStatus;
  subtotal: string;
  shippingAmount: string;
  discountAmount: string;
  totalAmount: string;
  createdAt: string;
}

/**
 * Purchase statistics for a customer.
 */
export interface AdminCustomerPurchaseStats {
  totalOrders: number;
  totalSpent: string;
}

/**
 * Complete administrative customer details.
 */
export interface AdminCustomerDetailApi {
  customer: AdminCustomerApi;
  addresses: AdminCustomerDetailAddressApi[];
  orders: AdminCustomerDetailOrderApi[];
  stats: AdminCustomerPurchaseStats;
}
